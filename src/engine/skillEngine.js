import { getResources } from '../data/resources';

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

function effectiveLevel(progress) {
  if (progress >= 100) return 'strong';
  if (progress > 0) return 'learning';
  return 'none';
}

export function analyzeCareer(career, answers = {}, watched = {}) {
  const base = [];
  let order = 0;

  career.stages.forEach((stage, stageIndex) => {
    stage.skills.forEach((skill) => {
      const level = answers[skill.id] ?? 'none';
      const total = getResources(skill).videos.length;
      const done = (watched[skill.id] ?? []).filter((i) => i < total).length;
      const start = LEVEL_PROGRESS[level];
      const progress = Math.round(start + ((100 - start) * done) / total);

      base.push({
        ...skill,
        stageId: stage.id,
        stageIndex,
        order: order++,
        level,
        effective: effectiveLevel(progress),
        progress,
        videosDone: done,
        videosTotal: total,
      });
    });
  });

  const byId = Object.fromEntries(base.map((s) => [s.id, s]));

  const skills = base.map((skill) => {
    const missing = skill.prereqs.filter((p) => byId[p].effective === 'none');
    const locked = missing.length > 0;
    const ready = skill.prereqs.every((p) => byId[p].effective === 'strong');

    let status = 'gap';
    if (locked) status = 'locked';
    else if (skill.effective === 'strong') status = 'strong';
    else if (skill.effective === 'learning') status = 'learning';

    return {
      ...skill,
      locked,
      ready,
      status,
      missingPrereqs: missing.map((id) => byId[id].name),
    };
  });

  const focus =
    skills
      .filter((s) => s.effective !== 'strong' && !s.locked)
      .sort(
        (a, b) =>
          Number(!a.ready) - Number(!b.ready) ||
          a.stageIndex - b.stageIndex ||
          (a.effective === 'none' ? 0 : 1) - (b.effective === 'none' ? 0 : 1) ||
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
    allComplete: skills.every((s) => s.effective === 'strong'),
  };
}

export function diffAnalysis(before, after) {
  const beforeSkills = Object.fromEntries(before.skills.map((s) => [s.id, s]));
  const beforeStages = Object.fromEntries(before.stages.map((s) => [s.id, s]));

  return {
    unlocked: after.skills
      .filter((s) => beforeSkills[s.id].status === 'locked' && s.status !== 'locked')
      .map((s) => s.id),
    mastered: after.skills
      .filter((s) => beforeSkills[s.id].status !== 'strong' && s.status === 'strong')
      .map((s) => s.id),
    stages: after.stages
      .filter((s) => s.progress === 100 && beforeStages[s.id].progress < 100)
      .map((s) => s.id),
  };
}