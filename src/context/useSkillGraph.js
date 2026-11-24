import { useContext } from 'react';
import { SkillContext } from './SkillContext';

export const useSkillGraph = () => useContext(SkillContext);