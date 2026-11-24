import { useEffect, useMemo, useState } from 'react';
import { SkillContext } from './SkillContext';
import { getCareer } from '../data/careers';
import { analyzeCareer } from '../engine/skillEngine';

const STORAGE_KEY = 'skillgraph:v1';
const emptyState = { careerId: null, answers: {}, completed: {} };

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

  
  const analysis = useMemo(
    () => (career ? analyzeCareer(career, careerAnswers) : null),
    [career, careerAnswers]
  );

  const value = {
    career,
    careerId: state.careerId,
    answers: careerAnswers ?? {},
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

    finishAssessment: () =>
      setState((s) => ({ ...s, completed: { ...s.completed, [s.careerId]: true } })),

    retakeAssessment: () =>
      setState((s) => ({ ...s, completed: { ...s.completed, [s.careerId]: false } })),
  };

  return <SkillContext.Provider value={value}>{children}</SkillContext.Provider>;
}