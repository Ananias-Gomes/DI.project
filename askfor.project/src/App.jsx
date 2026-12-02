import { useState } from 'react';
import Header from './components/Header';
import LoginPage from './pages/LoginPage';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';

const SESSION_KEY = 'askfor.session';

function readSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    return session && ['teacher', 'student'].includes(session.role) ? session : null;
  } catch (_) {
    return null;
  }
}

function AppContent() {
  const [profile, setProfile] = useState(readSession);

  const handleLogin = (nextProfile) => {
    setProfile(nextProfile);
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(nextProfile)); } catch (_) { /* session works in memory */ }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleLogout = () => {
    setProfile(null);
    try { localStorage.removeItem(SESSION_KEY); } catch (_) { /* no-op */ }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header profile={profile} onLogout={handleLogout} />
      {profile?.role === 'teacher' && <TeacherDashboard profile={profile} />}
      {profile?.role === 'student' && <StudentDashboard profile={profile} />}
      {!profile && <LoginPage onLogin={handleLogin} />}
    </>
  );
}

export default function App() {
  return <AppContent />;
}
