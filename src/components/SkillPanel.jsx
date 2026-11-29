import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useSkillGraph } from '../context/useSkillGraph';
import { LEVEL_PROGRESS } from '../engine/skillEngine';
import { getResources } from '../data/resources';

const statusLabel = {
  strong: 'Strong',
  learning: 'Learning',
  gap: 'Gap',
  locked: 'Locked',
};

export default function SkillPanel({ skillId, onClose }) {
  const { analysis, videos, toggleVideo } = useSkillGraph();
  const skill = analysis.skills.find((s) => s.id === skillId);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!skill) return null;

  const resources = getResources(skill);
  const done = videos[skill.id] ?? [];
  const start = LEVEL_PROGRESS[skill.level];
  const step = Math.round((100 - start) / resources.videos.length);

  return createPortal(
    <div className="panel-backdrop" onClick={onClose}>
      <aside className="panel" onClick={(event) => event.stopPropagation()}>
        <button className="panel-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <span className={`badge badge-${skill.status}`}>{statusLabel[skill.status]}</span>
        <h2>{skill.name}</h2>

        <div className="panel-progress">
          <div className="bar">
            <div className="bar-fill" style={{ width: `${skill.progress}%` }} />
          </div>
          <strong>{skill.progress}%</strong>
        </div>

        {skill.level === 'strong' ? (
          <p className="panel-note">
            You marked this skill Strong, so the lectures below are optional revision.
          </p>
        ) : (
          <p className="panel-note">
            Each lecture you finish adds about {step}% to this skill.
          </p>
        )}

        {skill.locked && (
          <p className="panel-note">Locked until you start: {skill.missingPrereqs.join(', ')}.</p>
        )}

        <h4>
          Video lectures · {done.length}/{resources.videos.length}
        </h4>
        <ul className="res-list">
          {resources.videos.map((video, index) => {
            const finished = done.includes(index);
            return (
              <li key={index} className={`res-item ${finished ? 'res-done' : ''}`}>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={finished}
                    onChange={() => toggleVideo(skill.id, index)}
                    aria-label={`Mark ${video.title} as finished`}
                  />
                  <span className="check-box" />
                </label>
                <a href={video.url} target="_blank" rel="noreferrer">
                  {video.title}
                  <small>Opens YouTube</small>
                </a>
              </li>
            );
          })}
        </ul>

        <h4>Websites to read</h4>
        <ul className="res-list">
          {resources.websites.map((link) => (
            <li key={link.url} className="res-item">
              <a href={link.url} target="_blank" rel="noreferrer">
                {link.title}
                <small>{new URL(link.url).hostname.replace('www.', '')}</small>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>,
    document.body
  );
}