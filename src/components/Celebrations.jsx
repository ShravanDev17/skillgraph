import { createPortal } from 'react-dom';
import { useSkillGraph } from '../context/useSkillGraph';

function list(names) {
  if (names.length <= 2) return names.join(' and ');
  return `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`;
}

export default function Celebrations() {
  const { celebration, analysis } = useSkillGraph();
  const { unlocked, mastered, stages, key } = celebration;

  if (!key) return null;

  const skillName = Object.fromEntries(analysis.skills.map((s) => [s.id, s.name]));
  const stageName = Object.fromEntries(analysis.stages.map((s) => [s.id, s.name]));

  const lines = [];
  if (stages.length) {
    lines.push({ type: 'stage', label: 'Stage complete', text: list(stages.map((id) => stageName[id])) });
  }
  if (mastered.length) {
    lines.push({ type: 'mastered', label: 'Skill mastered', text: list(mastered.map((id) => skillName[id])) });
  }
  if (unlocked.length) {
    lines.push({ type: 'unlocked', label: 'Unlocked', text: list(unlocked.map((id) => skillName[id])) });
  }

  return createPortal(
    <div className="toast" key={key} role="status" aria-live="polite">
      {lines.map((line) => (
        <div key={line.type} className={`toast-line toast-${line.type}`}>
          <span className="toast-label">{line.label}</span>
          <span className="toast-text">{line.text}</span>
        </div>
      ))}
    </div>,
    document.body
  );
}