export const LEVELS = ['none', 'learning', 'strong'];
export const LEVEL_PROGRESS = { none: 0, learning: 50, strong: 100 };

const average = (nums) =>
  nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) : 0;

function stageStatus(progress) {
  if (progress === 0) return 'Not started';
  if (progress === 100) return 'Complete';
  if (progress >= 75) return 'Nearly complete';
  return 'In progress';
}


export function analyzeCareer(career, answers = {}) {
  const levelOf = (id) => answers[id] ?? 'none';
  const skills = [];
  let order = 0;

  career.stages.forEach((stage, stageIndex) => {
    stage.skills.forEach((skill) => {
      const level = levelOf(skill.id);
      const missingPrereqs = skill.prereqs.filter((p) => levelOf(p) === 'none');
      const locked = missingPrereqs.length > 0;
      const ready = skill.prereqs.every((p) => levelOf(p) === 'strong');

      let status = 'gap';
      if (locked) status = 'locked';
      else if (level === 'strong') status = 'strong';
      else if (level === 'learning') status = 'learning';

      skills.push({
        ...skill,
        stageId: stage.id,
        stageIndex,
        order: order++,
        level,
        progress: LEVEL_PROGRESS[level],
        status,
        locked,
        ready,
        missingPrereqs,
      });
    });
  });

  const byId = Object.fromEntries(skills.map((s) => [s.id, s]));
  skills.forEach((s) => {
    s.missingPrereqs = s.missingPrereqs.map((id) => byId[id].name);
  });


  const focus =
    skills
      .filter((s) => s.level !== 'strong' && !s.locked)
      .sort(
        (a, b) =>
          Number(!a.ready) - Number(!b.ready) ||     
          a.stageIndex - b.stageIndex ||          
          (a.level === 'none' ? 0 : 1) - (b.level === 'none' ? 0 : 1) || 
          a.order - b.order
      )[0] ?? null;

  skills.forEach((s) => (s.isFocus = focus?.id === s.id));

  const stages = career.stages.map((stage, index) => {
    const stageSkills = skills.filter((s) => s.stageId === stage.id);
    const progress = average(stageSkills.map((s) => s.progress));
    return {
      ...stage,
      index,
      skills: stageSkills,
      progress,
      status: stageStatus(progress),
      isCurrent: stageSkills.some((s) => s.isFocus),
    };
  });

  const goals = career.goals.map((goal) => ({
    ...goal,
    progress: average(goal.skillIds.map((id) => byId[id].progress)),
  }));

  const count = (status) => skills.filter((s) => s.status === status).length;

  return {
    skills,
    stages,
    goals,
    focus,
    overall: average(skills.map((s) => s.progress)),
    counts: {
      strong: count('strong'),
      learning: count('learning'),
      gap: count('gap'),
      locked: count('locked'),
    },
    gaps: skills.filter((s) => s.status === 'gap'),
    allComplete: skills.every((s) => s.level === 'strong'),
  };
}