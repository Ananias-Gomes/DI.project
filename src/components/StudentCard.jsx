import { ArrowDownRight, ArrowUpRight, Minus, AlertTriangle } from 'lucide-react';
import { getMonthlyScore, getStudentMetrics, formatVariation } from '../utils/metrics';
import { TARGET_SCORE } from '../data/mockData';

export function StudentCard({ student, assessments, month, selectedSkill = 'Todas' }) {
  const metrics = getStudentMetrics(student, assessments, month);
  const displayScore = selectedSkill === 'Todas'
    ? metrics.average
    : Math.round(getMonthlyScore(assessments, student.id, month, selectedSkill) ?? 0);
  const isPriority = selectedSkill === 'Todas' ? metrics.priority : displayScore < TARGET_SCORE;
  const isUp = metrics.variation > 0;
  const isDown = metrics.variation < 0;

  return (
    <article className="student-card">
      <div className="student-card-heading">
        <img className="avatar" src={student.avatar} alt={`Avatar ilustrado de ${student.name}`} />
        <div className="student-identity"><h3>{student.name}</h3><span>Nível {student.level}</span></div>
        {isPriority && <span className="priority-badge"><AlertTriangle size={14} aria-hidden="true" /> Prioridade</span>}
      </div>
      <div className="student-focus"><span>Maior dificuldade</span><strong>{metrics.criticalSkill}</strong></div>
      <div className="progress-heading"><span>{selectedSkill === 'Todas' ? 'Média geral' : selectedSkill}</span><strong>{displayScore}%</strong></div>
      <div className="progress-track" role="progressbar" aria-label={`Desempenho de ${student.name} em ${selectedSkill === 'Todas' ? 'média geral' : selectedSkill}`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={displayScore}>
        <span className={displayScore < TARGET_SCORE ? 'progress-fill is-priority' : 'progress-fill'} style={{ width: `${Math.max(0, Math.min(100, displayScore))}%` }} />
      </div>
      <div className={`variation ${isUp ? 'positive' : isDown ? 'negative' : 'neutral'}`}>
        {isUp ? <ArrowUpRight size={16} aria-hidden="true" /> : isDown ? <ArrowDownRight size={16} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
        <span>{formatVariation(metrics.variation)}</span>
        <span className="variation-period">vs. mês anterior</span>
      </div>
      {isPriority ? <p className="priority-note">⚠ Abaixo de 60% em {selectedSkill === 'Todas' ? metrics.criticalSkill : selectedSkill}. Requer acompanhamento.</p> : <p className="success-note">✓ Sem prioridade crítica nesta visualização.</p>}
    </article>
  );
}

