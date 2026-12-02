import { useRef, useState } from 'react';
import { ClipboardPlus, Save } from 'lucide-react';
import { useData } from '../context/DataContext';
import { MONTHS, SKILLS } from '../data/mockData';

export default function GradeForm() {
  const { students, addAssessment } = useData();
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [skill, setSkill] = useState('Grammar');
  const [score, setScore] = useState('');
  const [month, setMonth] = useState('Novembro/2026');
  const [observation, setObservation] = useState('');
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');
  const studentRef = useRef(null);
  const skillRef = useRef(null);
  const scoreRef = useRef(null);
  const monthRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!studentId) nextErrors.studentId = 'Selecione um aluno.';
    if (!SKILLS.includes(skill)) nextErrors.skill = 'Selecione uma competência válida.';
    if (score === '' || !Number.isFinite(Number(score)) || Number(score) < 0 || Number(score) > 100) {
      nextErrors.score = 'Informe uma nota entre 0 e 100.';
    }
    if (!MONTHS.includes(month)) nextErrors.month = 'Selecione um mês de referência.';
    setErrors(nextErrors);
    setFeedback('');
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      ({ studentId: studentRef, skill: skillRef, score: scoreRef, month: monthRef })[firstError]?.current?.focus();
      return;
    }

    const selectedStudent = students.find((student) => student.id === studentId);
    addAssessment({ studentId, skill, score: Number(score), month, observation: observation.trim(), source: 'manual' });
    setFeedback(`Nota de ${Number(score)}% registrada para ${selectedStudent?.name} em ${skill}, ${month}.`);
    setScore('');
    setObservation('');
    setErrors({});
  };

  return (
    <section className="section-block form-section" id="lancar-notas" aria-labelledby="grade-title">
      <div className="section-heading">
        <div><span className="eyebrow">Atualização da turma</span><h2 id="grade-title">Lançamento de notas</h2><p>Registre uma avaliação. Os indicadores e gráficos são atualizados automaticamente.</p></div>
        <span className="section-icon"><ClipboardPlus size={22} aria-hidden="true" /></span>
      </div>
      <form className="grade-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field-group">
            <label htmlFor="grade-student">Aluno</label>
            <select id="grade-student" ref={studentRef} value={studentId} onChange={(event) => setStudentId(event.target.value)} aria-invalid={Boolean(errors.studentId)} aria-describedby={errors.studentId ? 'grade-student-error' : undefined}>
              {students.map((student) => <option value={student.id} key={student.id}>{student.name}</option>)}
            </select>
            {errors.studentId && <span className="field-error" id="grade-student-error">{errors.studentId}</span>}
          </div>
          <div className="field-group">
            <label htmlFor="grade-skill">Competência / avaliação</label>
            <select id="grade-skill" ref={skillRef} value={skill} onChange={(event) => setSkill(event.target.value)} aria-invalid={Boolean(errors.skill)} aria-describedby={errors.skill ? 'grade-skill-error' : undefined}>
              {SKILLS.map((item) => <option key={item}>{item}</option>)}
            </select>
            {errors.skill && <span className="field-error" id="grade-skill-error">{errors.skill}</span>}
          </div>
          <div className="field-group">
            <label htmlFor="grade-score">Nota (%)</label>
            <input id="grade-score" ref={scoreRef} type="number" min="0" max="100" step="1" inputMode="numeric" placeholder="0 a 100" value={score} onChange={(event) => setScore(event.target.value)} aria-invalid={Boolean(errors.score)} aria-describedby={errors.score ? 'grade-score-error' : 'grade-score-hint'} />
            <span className="field-hint" id="grade-score-hint">Use um número inteiro de 0 a 100.</span>
            {errors.score && <span className="field-error" id="grade-score-error">{errors.score}</span>}
          </div>
          <div className="field-group">
            <label htmlFor="grade-month">Mês de referência</label>
            <select id="grade-month" ref={monthRef} value={month} onChange={(event) => setMonth(event.target.value)} aria-invalid={Boolean(errors.month)} aria-describedby={errors.month ? 'grade-month-error' : undefined}>
              {MONTHS.map((item) => <option key={item}>{item}</option>)}
            </select>
            {errors.month && <span className="field-error" id="grade-month-error">{errors.month}</span>}
          </div>
          <div className="field-group field-full">
            <label htmlFor="grade-observation">Observação (opcional)</label>
            <textarea id="grade-observation" rows="3" value={observation} onChange={(event) => setObservation(event.target.value)} placeholder="Ex.: atividade de revisão de tempos verbais." />
          </div>
        </div>
        <div className="form-actions">
          <button className="button button-primary" type="submit"><Save size={17} aria-hidden="true" /> Salvar resultado</button>
          <span className="form-footnote">Dados armazenados neste navegador.</span>
        </div>
        <p className="form-feedback" role="status" aria-live="polite">{feedback}</p>
      </form>
    </section>
  );
}
