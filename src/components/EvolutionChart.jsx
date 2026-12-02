import { useMemo, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  Tooltip, Legend, Filler,
} from 'chart.js';
import { TrendingUp, AlertTriangle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { MONTHS, SKILLS, TARGET_SCORE } from '../data/mockData';
import { getMonthlyScore } from '../utils/metrics';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

export default function EvolutionChart({ lockedStudentId = null, compact = false }) {
  const { students, assessments } = useData();
  const { theme, colorblind } = useAccessibility();
  const [studentFilter, setStudentFilter] = useState(lockedStudentId || 'all');
  const [skillFilter, setSkillFilter] = useState('Todas');
  const studentId = lockedStudentId || studentFilter;
  const student = students.find((item) => item.id === studentId);
  const isDark = theme === 'escuro';
  const palette = colorblind
    ? { positive: isDark ? '#56B4E9' : '#0072B2', priority: isDark ? '#E69F00' : '#B34D00', target: isDark ? '#F0E442' : '#CC79A7' }
    : { positive: isDark ? '#8DB4FF' : '#0B2A5B', priority: isDark ? '#E69F00' : '#B34D00', target: isDark ? '#F0E442' : '#CC79A7' };

  const values = useMemo(() => MONTHS.map((month) => {
    if (studentId !== 'all') return getMonthlyScore(assessments, studentId, month, skillFilter);
    const scores = students.map((item) => getMonthlyScore(assessments, item.id, month, skillFilter)).filter((value) => value !== null);
    return scores.length ? scores.reduce((sum, value) => sum + value, 0) / scores.length : null;
  }), [assessments, students, studentId, skillFilter]);

  const latest = [...values].reverse().find((value) => value !== null);
  const previous = [...values].slice(0, -1).reverse().find((value) => value !== null);
  const priority = latest !== null && latest !== undefined && latest < TARGET_SCORE;
  const delta = latest !== null && latest !== undefined && previous !== null && previous !== undefined ? Math.round(latest - previous) : null;
  const subject = student?.name || 'turma inteira';
  const summary = `${subject}, competência ${skillFilter}: ${MONTHS.map((month, index) => `${month}: ${values[index] === null ? 'sem nota' : `${Math.round(values[index])}%`}`).join('; ')}. Meta mínima: 60%.`;

  const chartData = {
    labels: MONTHS.map((month) => month.replace('/2026', '')),
    datasets: [
      {
        label: priority ? 'Prioridade — abaixo de 60%' : 'Evolução do desempenho',
        data: values.map((value) => value === null ? null : Math.round(value)),
        borderColor: priority ? palette.priority : palette.positive,
        backgroundColor: priority ? `${palette.priority}20` : `${palette.positive}18`,
        borderWidth: 3,
        borderDash: priority ? [8, 4] : [],
        pointStyle: priority ? 'triangle' : 'circle',
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: priority ? palette.priority : palette.positive,
        pointBorderColor: isDark ? '#0A0A0A' : '#FFFFFF',
        pointBorderWidth: 2,
        tension: 0.32,
        spanGaps: false,
      },
      {
        label: 'Meta mínima (60%)',
        data: MONTHS.map(() => TARGET_SCORE),
        borderColor: palette.target,
        borderWidth: 2,
        borderDash: [2, 4],
        pointRadius: 0,
        pointHoverRadius: 0,
        pointStyle: 'line',
        tension: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { position: 'bottom', labels: { color: isDark ? '#FFFFFF' : '#0A0A0A', usePointStyle: true, padding: 20, boxWidth: 10, font: { family: 'Atkinson Hyperlegible, Verdana, sans-serif', size: 12 } } },
      tooltip: { callbacks: { label: (context) => `${context.dataset.label}: ${context.parsed.y}%` } },
    },
    scales: {
      x: { grid: { color: isDark ? '#FFFFFF18' : '#0B2A5B14' }, ticks: { color: isDark ? '#DCE6F8' : '#52617A' } },
      y: { min: 0, max: 100, ticks: { stepSize: 20, color: isDark ? '#DCE6F8' : '#52617A', callback: (value) => `${value}%` }, grid: { color: isDark ? '#FFFFFF18' : '#0B2A5B14' }, title: { display: true, text: 'Desempenho (%)', color: isDark ? '#FFFFFF' : '#0A0A0A' } },
    },
  };

  return (
    <section className={`section-block chart-section ${compact ? 'chart-compact' : ''}`} id={compact ? 'minha-evolucao' : 'evolucao'} aria-labelledby={compact ? 'student-chart-title' : 'chart-title'}>
      <div className="section-heading">
        <div><span className="eyebrow">Acompanhamento ao longo do tempo</span><h2 id={compact ? 'student-chart-title' : 'chart-title'}>{compact ? 'Minha evolução' : 'Dashboard de evolução'}</h2><p>{compact ? 'Veja como seu desempenho mudou nos últimos meses.' : 'Compare a média mensal por aluno e competência.'}</p></div>
        <span className="section-icon"><TrendingUp size={22} aria-hidden="true" /></span>
      </div>
      {!compact && (
        <div className="chart-filters">
          <div className="field-group"><label htmlFor="chart-student">Aluno</label><select id="chart-student" value={studentFilter} onChange={(event) => setStudentFilter(event.target.value)}><option value="all">Turma inteira</option>{students.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></div>
          <div className="field-group"><label htmlFor="chart-skill">Habilidade</label><select id="chart-skill" value={skillFilter} onChange={(event) => setSkillFilter(event.target.value)}><option>Todas</option>{SKILLS.map((skill) => <option key={skill}>{skill}</option>)}</select></div>
        </div>
      )}
      <div className="chart-shell">
        <div className="chart-legend-note"><span className={priority ? 'legend-symbol priority-symbol' : 'legend-symbol positive-symbol'}>{priority ? '▲' : '●'}</span>{priority ? 'Prioridade: resultado abaixo de 60% (linha tracejada).' : 'Evolução do desempenho (linha contínua).'}</div>
        <div className="chart-canvas-wrap" role="img" aria-label={summary} aria-describedby={compact ? 'student-chart-summary' : 'chart-summary'}>
          <Line data={chartData} options={chartOptions} />
        </div>
        <p className="chart-accessible-summary" id={compact ? 'student-chart-summary' : 'chart-summary'}>{summary}</p>
        <div className="chart-values" aria-label="Resumo dos valores por mês">
          {MONTHS.map((month, index) => <div className="chart-value" key={month}><span>{month}</span><strong>{values[index] === null ? 'Sem nota' : `${Math.round(values[index])}%`}</strong></div>)}
          <div className="chart-value target-value"><span>Meta mínima</span><strong>60%</strong></div>
        </div>
        <div className={`chart-insight ${priority ? 'insight-priority' : 'insight-success'}`} role="status" aria-live="polite">
          {priority ? <AlertTriangle size={18} aria-hidden="true" /> : <TrendingUp size={18} aria-hidden="true" />}
          <span>{priority ? `Atenção: ${subject} está abaixo da meta mínima nesta visualização.` : `Resultado atual ${latest === null || latest === undefined ? 'indisponível' : `${Math.round(latest)}%`}${delta === null ? '' : ` (${delta > 0 ? '+' : ''}${delta} pts em relação ao mês anterior)`}.`}</span>
        </div>
      </div>
    </section>
  );
}
