import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { useData } from '../context/DataContext';
import { normalizeText, SKILLS } from '../data/mockData';
import { getStudentMetrics } from '../utils/metrics';
import { StudentCard } from './StudentCard';

export default function StudentsSection({ month }) {
  const { students, assessments } = useData();
  const [query, setQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('Todas');

  const filteredStudents = useMemo(() => students.filter((student) => {
    const matchesName = normalizeText(student.name).includes(normalizeText(query));
    const criticalSkill = getStudentMetrics(student, assessments, month).criticalSkill;
    const matchesSkill = selectedSkill === 'Todas' || criticalSkill === selectedSkill;
    return matchesName && matchesSkill;
  }), [students, assessments, month, query, selectedSkill]);

  return (
    <section className="section-block" id="alunos" aria-labelledby="students-title">
      <div className="section-heading">
        <div><span className="eyebrow">Acompanhamento individual</span><h2 id="students-title">Alunos</h2><p>Dados demonstrativos para acompanhar a turma e localizar prioridades.</p></div>
        <span className="section-count"><Users size={17} aria-hidden="true" /> {filteredStudents.length} de {students.length}</span>
      </div>
      <label className="search-field" htmlFor="student-search">
        <Search size={18} aria-hidden="true" />
        <input id="student-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar aluno pelo nome" />
      </label>
      <div className="filter-row" role="group" aria-label="Filtrar alunos pela maior dificuldade">
        {['Todas', ...SKILLS].map((skill) => (
          <button key={skill} className={`filter-chip ${selectedSkill === skill ? 'is-selected' : ''}`} type="button" onClick={() => setSelectedSkill(skill)} aria-pressed={selectedSkill === skill}>{skill}</button>
        ))}
      </div>
      <p className="results-status" role="status" aria-live="polite">{filteredStudents.length} aluno(s) encontrado(s){selectedSkill !== 'Todas' ? ` com ${selectedSkill} como maior dificuldade` : ''}.</p>
      {filteredStudents.length ? (
        <div className="student-grid">
          {filteredStudents.map((student) => <StudentCard key={student.id} student={student} assessments={assessments} month={month} selectedSkill={selectedSkill} />)}
        </div>
      ) : (
        <div className="empty-state"><Search size={24} aria-hidden="true" /><p>Nenhum aluno encontrado. Ajuste a busca ou selecione outra competência.</p></div>
      )}
      <p className="directory-hint">Os filtros por competência consideram a maior dificuldade identificada no mês de referência.</p>
    </section>
  );
}
