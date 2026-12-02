import { useRef, useState } from 'react';
import { ArrowRight, KeyRound, ShieldCheck, UserRound } from 'lucide-react';
import Carousel from '../components/Carousel';
import Footer from '../components/Footer';
import { useData } from '../context/DataContext';

const TEACHER_EMAIL = 'professor@askfor.project';
const TEACHER_PASSWORD = 'professor123';
const STUDENT_PASSWORD = 'aluno123';

export default function LoginPage({ onLogin }) {
  const { students } = useData();
  const [role, setRole] = useState('teacher');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const fillDemo = (nextRole) => {
    setRole(nextRole);
    setEmail(nextRole === 'teacher' ? TEACHER_EMAIL : students[0]?.email || 'ana@askfor.project');
    setPassword(nextRole === 'teacher' ? TEACHER_PASSWORD : STUDENT_PASSWORD);
    setErrors({});
    setFeedback('Dados de demonstração preenchidos. Clique em Entrar para acessar.');
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Informe um e-mail válido.';
    if (password.length < 6) nextErrors.password = 'A senha deve ter pelo menos 6 caracteres.';
    setErrors(nextErrors);
    setFeedback('');
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      ({ email: emailRef, password: passwordRef })[firstError]?.current?.focus();
      return;
    }

    if (role === 'teacher') {
      if (email.trim().toLowerCase() !== TEACHER_EMAIL || password !== TEACHER_PASSWORD) {
        setErrors({ credentials: 'Não foi possível validar o acesso de demonstração do professor. Confira os dados ou use o preenchimento rápido.' });
        passwordRef.current?.focus();
        return;
      }
      onLogin({ role: 'teacher', name: 'Professor de Inglês', email: TEACHER_EMAIL });
      return;
    }

    const student = students.find((item) => item.email.toLowerCase() === email.trim().toLowerCase());
    if (!student || password !== STUDENT_PASSWORD) {
      setErrors({ credentials: 'E-mail ou senha de aluno incorretos. Use uma das contas de demonstração.' });
      passwordRef.current?.focus();
      return;
    }
    onLogin({ role: 'student', name: student.name, email: student.email, studentId: student.id });
  };

  return (
    <>
      <main id="conteudo" tabIndex="-1" className="login-layout">
        <section className="login-story" id="inicio" aria-labelledby="login-story-title">
          <div className="story-kicker"><ShieldCheck size={17} aria-hidden="true" /> Aprender, acompanhar, evoluir</div>
          <h1 id="login-story-title">Veja onde cada aluno trava e quanto avançou de um mês para o outro.</h1>
          <p className="story-description">Atividades, conteúdos e provas ficam no mesmo lugar. Compare os resultados, reconheça avanços e planeje a próxima aula com dados claros.</p>
          <div className="story-points">
            <div><span>01</span><p><strong>Visão individual</strong><small>Enxergue as necessidades de cada estudante.</small></p></div>
            <div><span>02</span><p><strong>Comparação mensal</strong><small>Acompanhe mudanças nas seis competências.</small></p></div>
            <div><span>03</span><p><strong>Meta de 60%</strong><small>Identifique pontos que precisam de reforço.</small></p></div>
          </div>
          <Carousel />
        </section>

        <section className="login-access" aria-labelledby="login-title">
          <div className="login-card">
            <div className="login-card-heading">
              <span className="login-icon"><UserRound size={24} aria-hidden="true" /></span>
              <span className="eyebrow">Área de acesso</span>
              <h2 id="login-title">Acesse sua plataforma</h2>
              <p>Escolha seu perfil para continuar.</p>
            </div>
            <div className="role-switch" role="group" aria-label="Selecione seu perfil">
              <button type="button" onClick={() => { setRole('teacher'); setErrors({}); }} aria-pressed={role === 'teacher'} className={role === 'teacher' ? 'is-active' : ''}>Sou Professor</button>
              <button type="button" onClick={() => { setRole('student'); setErrors({}); }} aria-pressed={role === 'student'} className={role === 'student' ? 'is-active' : ''}>Sou Aluno</button>
            </div>
            <form className="login-form" onSubmit={submit} noValidate>
              <div className="field-group">
                <label htmlFor="login-email">E-mail</label>
                <input id="login-email" ref={emailRef} type="email" autoComplete="username" placeholder="voce@email.com" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(errors.email || errors.credentials)} aria-describedby={errors.email ? 'login-email-error' : errors.credentials ? 'login-credentials-error' : undefined} />
                {errors.email && <span className="field-error" id="login-email-error">{errors.email}</span>}
              </div>
              <div className="field-group">
                <label htmlFor="login-password">Senha</label>
                <input id="login-password" ref={passwordRef} type="password" autoComplete="current-password" placeholder="Digite sua senha" value={password} onChange={(event) => setPassword(event.target.value)} aria-invalid={Boolean(errors.password || errors.credentials)} aria-describedby={errors.password ? 'login-password-error' : errors.credentials ? 'login-credentials-error' : undefined} />
                {errors.password && <span className="field-error" id="login-password-error">{errors.password}</span>}
              </div>
              {errors.credentials && <p className="login-error" id="login-credentials-error" role="alert">{errors.credentials}</p>}
              <button className="button button-primary login-submit" type="submit">Entrar <ArrowRight size={18} aria-hidden="true" /></button>
              <p className="form-feedback" role="status" aria-live="polite">{feedback}</p>
            </form>
            <div className="demo-access">
              <div className="demo-heading"><KeyRound size={16} aria-hidden="true" /><span>Acesso rápido de demonstração</span></div>
              <button className="demo-button" type="button" onClick={() => fillDemo('teacher')}><span>Preencher como professor</span><span>→</span></button>
              <button className="demo-button" type="button" onClick={() => fillDemo('student')}><span>Preencher como Ana Beatriz</span><span>→</span></button>
              <p>Professor: professor@askfor.project · senha professor123<br />Aluno: ana@askfor.project · senha aluno123</p>
            </div>
          </div>
          <p className="login-disclaimer">Protótipo acadêmico · Contas e dados fictícios, sem autenticação de servidor.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
