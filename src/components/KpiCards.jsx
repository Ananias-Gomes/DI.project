import { AlertTriangle, BookOpenCheck, TrendingUp } from 'lucide-react';
import { useData } from '../context/DataContext';
import { getClassAverage, getCriticalClassSkill, getCurrentMonth, getStudentMetrics } from '../utils/metrics';

export default function KpiCards() {
  const { students, assessments } = useData();
  const month = getCurrentMonth(assessments);
  const average = getClassAverage(assessments, students, month);
  const priorityCount = students.filter((student) => getStudentMetrics(student, assessments, month).priority).length;
  const critical = getCriticalClassSkill(assessments, students, month);

  const cards = [
    { label: 'Média geral da turma', value: `${average}%`, detail: `Resultado consolidado de ${month}.`, icon: TrendingUp, tone: 'blue' },
    { label: 'Alunos em prioridade', value: String(priorityCount).padStart(2, '0'), detail: 'Com pelo menos uma competência abaixo de 60%.', icon: AlertTriangle, tone: 'orange' },
    { label: 'Habilidade mais crítica', value: critical.skill, detail: `Média da turma: ${Math.round(critical.average)}%.`, icon: BookOpenCheck, tone: 'purple' },
  ];

  return (
    <section className="kpi-grid" aria-label="Resumo da turma">
      {cards.map(({ label, value, detail, icon: Icon, tone }) => (
        <article className={`kpi-card kpi-${tone}`} key={label}>
          <div className="kpi-topline"><span>{label}</span><span className="kpi-icon"><Icon size={20} aria-hidden="true" /></span></div>
          <strong className="kpi-value">{value}</strong>
          <p>{detail}</p>
        </article>
      ))}
    </section>
  );
}
