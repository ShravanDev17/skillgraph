import { useEffect, useMemo, useState } from 'react';
import { SkillContext } from './SkillContext';
import { getCareer } from '../data/careers';
import { analyzeCareer } from '../engine/skillEngine';

const STORAGE_KEY = 'skillgraph:v1';
const emptyState = { careerId: null, answers: {}, completed: {}, videos: {} };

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

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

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
    analysis,

    selectCareer: (id) => setState((s) => ({ ...s, careerId: id })),

    setAnswer: (skillId, level) =>
      setState((s) => ({
        ...s,
        answers: {
          ...s.answers,
          [s.careerId]: { ...s.answers[s.careerId], [skillId]: level },
        },
      })),

    toggleVideo: (skillId, index) =>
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
      }),

    finishAssessment: () =>
      setState((s) => ({ ...s, completed: { ...s.completed, [s.careerId]: true } })),

    retakeAssessment: () =>
      setState((s) => ({ ...s, completed: { ...s.completed, [s.careerId]: false } })),
  };

  return <SkillContext.Provider value={value}>{children}</SkillContext.Provider>;
}