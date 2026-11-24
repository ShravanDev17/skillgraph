import { careers } from './data/careers';
import { useSkillGraph } from './context/useSkillGraph';

export default function App() {
  const { careerId, selectCareer, setAnswer, analysis } = useSkillGraph();

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Engine test</h1>
      {careers.map((c) => (
        <button key={c.id} onClick={() => selectCareer(c.id)} disabled={careerId === c.id}>
          {c.name}
        </button>
      ))}

      {analysis && (
        <>
          <h2>Overall: {analysis.overall}%</h2>
          <p>
            Focus this week: <b>{analysis.focus ? analysis.focus.name : 'All complete!'}</b>
          </p>
          <p>
            Strong {analysis.counts.strong} · Learning {analysis.counts.learning} · Gap{' '}
            {analysis.counts.gap} · Locked {analysis.counts.locked}
          </p>
          {analysis.skills.map((s) => (
            <div key={s.id} style={{ margin: '6px 0' }}>
              {s.name} — <b>{s.status}</b> ({s.progress}%){' '}
              {['none', 'learning', 'strong'].map((l) => (
                <button key={l} onClick={() => setAnswer(s.id, l)} disabled={s.level === l}>
                  {l}
                </button>
              ))}
            </div>
          ))}
        </>
      )}
    </div>
  );
}