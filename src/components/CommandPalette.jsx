import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useSkillGraph } from '../context/useSkillGraph';

const statusLabel = {
  strong: 'Strong',
  learning: 'Learning',
  gap: 'Gap',
  locked: 'Locked',
};

const groupOrder = { Pages: 0, Actions: 1, Skills: 2 };

function PaletteBody({ onClose, onOpenSkill }) {
  const navigate = useNavigate();
  const { analysis, retakeAssessment } = useSkillGraph();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  const stageName = Object.fromEntries(analysis.stages.map((s) => [s.id, s.name]));

  const all = [
    { id: 'page-dashboard', group: 'Pages', title: 'Dashboard', hint: 'Your overview and focus', run: () => navigate('/dashboard') },
    { id: 'page-roadmap', group: 'Pages', title: 'Roadmap', hint: 'Stacked stages', run: () => navigate('/roadmap') },
    { id: 'page-constellation', group: 'Pages', title: 'Constellation', hint: 'Your skill sky', run: () => navigate('/constellation') },
    { id: 'page-progress', group: 'Pages', title: 'Progress', hint: 'Every skill in numbers', run: () => navigate('/progress') },
    {
      id: 'action-retake',
      group: 'Actions',
      title: 'Retake assessment',
      hint: 'Update your answers',
      run: () => {
        retakeAssessment();
        navigate('/assessment');
      },
    },
    ...analysis.skills.map((skill) => ({
      id: `skill-${skill.id}`,
      group: 'Skills',
      title: skill.name,
      status: skill.status,
      hint: `${stageName[skill.stageId]} · ${statusLabel[skill.status]} · ${skill.progress}%`,
      run: () => onOpenSkill(skill.id),
    })),
  ];

  const q = query.trim().toLowerCase();
  const results = all
    .filter((item) => !q || `${item.title} ${item.hint}`.toLowerCase().includes(q))
    .map((item) => ({ item, rank: item.title.toLowerCase().startsWith(q) ? 0 : 1 }))
    .sort((a, b) => groupOrder[a.item.group] - groupOrder[b.item.group] || a.rank - b.rank)
    .map((entry) => entry.item);

  const active = Math.min(index, Math.max(results.length - 1, 0));

  useEffect(() => {
    const node = listRef.current?.querySelector('[data-active="true"]');
    if (node) node.scrollIntoView({ block: 'nearest' });
  }, [active, query]);

  const choose = (item) => {
    item.run();
    onClose();
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIndex(Math.min(active + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIndex(Math.max(active - 1, 0));
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault();
      choose(results[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  const rows = results.flatMap((item, i) => {
    const out = [];
    if (i === 0 || results[i - 1].group !== item.group) {
      out.push({ type: 'group', key: `group-${item.group}`, label: item.group });
    }
    out.push({ type: 'item', key: item.id, item, i });
    return out;
  });

  return createPortal(
    <div className="pal-backdrop" onMouseDown={onClose}>
      <div
        className="pal"
        role="dialog"
        aria-modal="true"
        aria-label="Search SkillGraph"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <input
          className="pal-input"
          autoFocus
          value={query}
          placeholder="Search skills and pages"
          aria-label="Search skills and pages"
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
        />

        <div className="pal-list" role="listbox" ref={listRef}>
          {rows.length === 0 && <div className="pal-empty">Nothing matches "{query}".</div>}
          {rows.map((row) =>
            row.type === 'group' ? (
              <div key={row.key} className="pal-group">
                {row.label}
              </div>
            ) : (
              <button
                key={row.key}
                className="pal-item"
                role="option"
                aria-selected={row.i === active}
                data-active={row.i === active}
                onMouseMove={() => setIndex(row.i)}
                onClick={() => choose(row.item)}
              >
                <span className="pal-title">
                  {row.item.status && <i className={`pal-dot ${row.item.status}`} />}
                  {row.item.title}
                </span>
                <span className="pal-hint">{row.item.hint}</span>
              </button>
            )
          )}
        </div>

        <div className="pal-foot">
          <span><kbd>↑</kbd> <kbd>↓</kbd> move</span>
          <span><kbd>Enter</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function CommandPalette({ open, onClose, onOpenSkill }) {
  if (!open) return null;
  return <PaletteBody onClose={onClose} onOpenSkill={onOpenSkill} />;
}