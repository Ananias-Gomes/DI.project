import { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, GraduationCap, MessageCircle, Sparkles } from 'lucide-react';
import EvolutionChart from '../components/EvolutionChart';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import { useData } from '../context/DataContext';
import { SKILLS, TARGET_SCORE } from '../data/mockData';
import { getCurrentMonth, getMonthlyScore } from '../utils/metrics';

export default function StudentDashboard({ profile }) {
  const { students, assessments } = useData();
  const student = students.find((item) => item.id === profile.studentId) || students[0];
  const month = getCurrentMonth(assessments);
  const results = useMemo(() => SKILLS.map((skill) => ({
    skill,
    score: getMonthlyScore(assessments, student.id, month, skill),
  })), [assessments, student.id, month]);
  const completed = results.filter((item) => item.score !== null).length;
  const priorities = results.filter((item) => item.score !== null && item.score < TARGET_SCORE);
  const average = completed ? Math.round(results.reduce((sum, item) => sum + (item.score ?? 0), 0) / completed) : 0;

  return (
    <>
      <main id="conteudo" tabIndex="-1" className="dashboard-main student-main">
        <section className="student-welcome" id="inicio" aria-labelledby="student-welcome-title">
          <div className="student-welcome-copy"><span className="eyebrow">Seu espaço de aprendizagem</span><h1 id="student-welcome-title">Olá, {student.name.split(' ')[0]}! <span aria-hidden="true">👋</span></h1><p>Este é o seu mapa de progresso. Aqui você acompanha suas competências e percebe o que já avançou.</p><div className="student-level-line"><span className="level-chip">Nível {student.level}</span><span>Referência: {month}</span></div></div>
          <div className="student-welcome-card"><span className="welcome-card-icon"><GraduationCap size={25} aria-hidden="true" /></span><span>Média geral</span><strong>{average}%</strong><small>{priorities.length ? `${priorities.length} competência(s) para reforçar` : 'Você está acima da meta em todas as competências!'}</small></div>
        </section>

        <section className="section-block" id="minhas-notas" aria-labelledby="my-grades-title">
          <div className="section-heading"><div><span className="eyebrow">Visão individual</span><h2 id="my-grades-title">Minhas competências</h2><p>Resultados mais recentes por habilidade. A meta mínima de referência é 60%.</p></div><span className="section-count">{completed} de 6 avaliadas</span></div>
          <div className="competency-grid">
            {results.map(({ skill, score }) => {
              const numericScore = score === null ? 0 : Math.round(score);
              const isPriority = score !== null && score < TARGET_SCORE;
              return (
                <article className={`competency-card ${isPriority ? 'competency-priority' : ''}`} key={skill}>
                  <div className="competency-card-top"><span>{skill}</span>{isPriority ? <span className="priority-badge"><AlertTriangle size={13} aria-hidden="true" /> Prioridade</span> : score === null ? <span className="not-rated">Sem nota</span> : <span className="success-indicator"><CheckCircle2 size={15} aria-hidden="true" /> Na meta</span>}</div>
                  <strong className="competency-score">{score === null ? '—' : `${numericScore}%`}</strong>
                  <div className="progress-track" role="progressbar" aria-label={`${skill}: ${score === null ? 'sem nota' : `${numericScore}%`}`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={numericScore}><span className={`progress-fill ${isPriority ? 'is-priority' : ''}`} style={{ width: `${numericScore}%` }} /></div>
                  <p>{isPriority ? `Abaixo da meta mínima. Vale dedicar um tempo extra a ${skill}.` : score === null ? 'Ainda não há resultado registrado.' : 'Competência dentro da meta mínima.'}</p>
                </article>
              );
            })}
          </div>
          {priorities.length > 0 ? <p className="student-priority-message" role="status"><AlertTriangle size={18} aria-hidden="true" /> <span><strong>Ponto de atenção:</strong> {priorities.map((item) => item.skill).join(', ')} {priorities.length === 1 ? 'está abaixo' : 'estão abaixo'} de 60%. Isso indica assuntos para praticar, não define sua capacidade de aprender.</span></p> : <p className="student-success-message" role="status"><Sparkles size={18} aria-hidden="true" /> Muito bem! Todas as competências avaliadas estão na meta ou acima dela.</p>}
        </section>

        <EvolutionChart lockedStudentId={student.id} compact />
        <div className="student-contact-cta"><div><span className="eyebrow">Conte com apoio</span><h2>Ficou com alguma dúvida?</h2><p>Envie uma mensagem ao professor para conversar sobre uma competência ou atividade.</p></div><a className="button button-primary" href="#contato"><MessageCircle size={17} aria-hidden="true" /> Falar com o professor</a></div>
        <ContactForm profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
