import { MONTHS, SKILLS, TARGET_SCORE } from '../data/mockData';

export function getMonthlyScore(assessments, studentId, month, skill) {
  const records = assessments.filter((item) =>
    item.studentId === studentId && item.month === month && (!skill || skill === 'Todas' || item.skill === skill),
  );
  if (!records.length) return null;
  return records.reduce((sum, item) => sum + Number(item.score), 0) / records.length;
}

export function getStudentAverage(assessments, studentId, month) {
  return getMonthlyScore(assessments, studentId, month, 'Todas');
}

export function getSkillScores(assessments, studentId, month) {
  return SKILLS.map((skill) => ({
    skill,
    score: getMonthlyScore(assessments, studentId, month, skill),
  }));
}

export function getCurrentMonth(assessments) {
  const present = MONTHS.filter((month) => assessments.some((item) => item.month === month));
  return present[present.length - 1] || MONTHS[MONTHS.length - 1];
}

export function getStudentMetrics(student, assessments, month = getCurrentMonth(assessments)) {
  const monthIndex = MONTHS.indexOf(month);
  const previousMonth = MONTHS[Math.max(0, monthIndex - 1)];
  const average = getStudentAverage(assessments, student.id, month) ?? 0;
  const previousAverage = monthIndex > 0 ? getStudentAverage(assessments, student.id, previousMonth) : null;
  const variation = previousAverage === null ? 0 : average - previousAverage;
  const skills = getSkillScores(assessments, student.id, month)
    .filter((item) => item.score !== null)
    .sort((a, b) => a.score - b.score);
  return {
    average: Math.round(average),
    previousAverage: previousAverage === null ? null : Math.round(previousAverage),
    variation: Math.round(variation),
    criticalSkill: skills[0]?.skill || student.focus,
    criticalScore: skills[0]?.score ?? null,
    priority: skills.some((item) => item.score < TARGET_SCORE),
    skills,
  };
}

export function getClassAverage(assessments, students, month = getCurrentMonth(assessments)) {
  if (!students.length) return 0;
  const values = students.map((student) => getStudentAverage(assessments, student.id, month)).filter((value) => value !== null);
  return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0;
}

export function getCriticalClassSkill(assessments, students, month = getCurrentMonth(assessments)) {
  const averages = SKILLS.map((skill) => {
    const values = students.map((student) => getMonthlyScore(assessments, student.id, month, skill)).filter((value) => value !== null);
    return { skill, average: values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 101 };
  }).sort((a, b) => a.average - b.average);
  return averages[0] || { skill: '—', average: 0 };
}

export function formatVariation(value) {
  if (value > 0) return `Subiu +${value} pts`;
  if (value < 0) return `Caiu ${Math.abs(value)} pts`;
  return 'Sem variação';
}
