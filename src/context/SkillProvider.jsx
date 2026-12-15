import { useEffect, useMemo, useRef, useState } from 'react';
import { SkillContext } from './SkillContext';
import { getCareer } from '../data/careers';
import { analyzeCareer, diffAnalysis } from '../engine/skillEngine';

const STORAGE_KEY = 'skillgraph:v1';
const CELEBRATION_MS = 6000;
const emptyState = { careerId: null, answers: {}, completed: {}, videos: {} };
const emptyCelebration = { unlocked: [], mastered: [], stages: [], key: 0 };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...emptyState, ...JSON.parse(raw) } : emptyState;
  } catch {
    return emptyState;
  }
}

export function SkillProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [celebration, setCelebration] = useState(emptyCelebration);
  const timer = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const career = getCareer(state.careerId);
  const careerAnswers = state.answers[state.careerId];
  const careerVideos = state.videos[state.careerId];

  const analysis = useMemo(
    () => (career ? analyzeCareer(career, careerAnswers, careerVideos) : null),
    [career, careerAnswers, careerVideos]
  );

  const value = {
    career,
    careerId: state.careerId,
    answers: careerAnswers ?? {},
    videos: careerVideos ?? {},
    assessmentComplete: Boolean(state.completed[state.careerId]),
    completed: state.completed,
    analysis,
    celebration,

    selectCareer: (id) => setState((s) => ({ ...s, careerId: id })),

    setAnswer: (skillId, level) =>
      setState((s) => ({
        ...s,
        answers: {
          ...s.answers,
          [s.careerId]: { ...s.answers[s.careerId], [skillId]: level },
        },
      })),

    toggleVideo: (skillId, index) => {
      const currentMap = state.videos[state.careerId] ?? {};
      const currentList = currentMap[skillId] ?? [];
      const nextList = currentList.includes(index)
        ? currentList.filter((i) => i !== index)
        : [...currentList, index];

      const after = analyzeCareer(career, careerAnswers, { ...currentMap, [skillId]: nextList });
      const changes = diffAnalysis(analysis, after);

      setState((s) => {
        const careerMap = s.videos[s.careerId] ?? {};
        const current = careerMap[skillId] ?? [];
        const next = current.includes(index)
          ? current.filter((i) => i !== index)
          : [...current, index];
        return {
          ...s,
          videos: { ...s.videos, [s.careerId]: { ...careerMap, [skillId]: next } },
        };
      });

      if (changes.unlocked.length || changes.mastered.length || changes.stages.length) {
        clearTimeout(timer.current);
        setCelebration({ ...changes, key: Date.now() });
        timer.current = setTimeout(() => setCelebration(emptyCelebration), CELEBRATION_MS);
      }
    },

    finishAssessment: () =>
      setState((s) => ({ ...s, completed: { ...s.completed, [s.careerId]: true } })),

    retakeAssessment: () =>
      setState((s) => ({ ...s, completed: { ...s.completed, [s.careerId]: false } })),
  };

  return <SkillContext.Provider value={value}>{children}</SkillContext.Provider>;
}