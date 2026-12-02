import { GraduationCap, LogOut } from 'lucide-react';
import AccessibilityBar from './AccessibilityBar';

export default function Header({ profile, onLogout }) {
  const isStudent = profile?.role === 'student';
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="askfor.project — início">
          <span className="brand-mark"><GraduationCap size={25} aria-hidden="true" /></span>
          <span><strong>askfor.project</strong><small>Mapa de Progresso de Inglês</small></span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          {profile ? (
            <>
              <a href="#inicio">Início</a>
              {isStudent ? <a href="#minhas-notas">Minhas notas</a> : <><a href="#alunos">Alunos</a><a href="#evolucao">Evolução</a></>}
              <a href="#contato">Contato</a>
            </>
          ) : (
            <><a href="#recursos">Recursos</a><a href="#sobre">Sobre</a></>
          )}
        </nav>
        {profile && (
          <div className="profile-actions">
            <span className="profile-name">{profile.name}</span>
            <button className="button button-outline header-logout" type="button" onClick={onLogout}>
              <LogOut size={16} aria-hidden="true" /> Sair
            </button>
          </div>
        )}
      </header>
      <div className="accessibility-wrap"><AccessibilityBar /></div>
    </>
  );
}
