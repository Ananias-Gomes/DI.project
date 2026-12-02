import { ExternalLink, HeartHandshake } from 'lucide-react';

export default function Footer({ profile = null }) {
  const navigation = profile?.role === 'student'
    ? [{ label: 'Minhas notas', href: '#minhas-notas' }, { label: 'Minha evolução', href: '#minha-evolucao' }, { label: 'Contato', href: '#contato' }]
    : profile?.role === 'teacher'
      ? [{ label: 'Alunos', href: '#alunos' }, { label: 'Evolução', href: '#evolucao' }, { label: 'Contato', href: '#contato' }]
      : [{ label: 'Início', href: '#inicio' }, { label: 'Recursos', href: '#recursos' }, { label: 'Sobre', href: '#sobre' }];
  return (
    <footer className="site-footer" id="sobre">
      <div className="footer-main">
        <div className="footer-brand"><div className="footer-logo">askfor.project</div><p>Um mapa simples para enxergar a evolução no aprendizado de inglês, mês a mês.</p><span className="footer-note"><HeartHandshake size={16} aria-hidden="true" /> Aprendizagem com acompanhamento.</span></div>
        <div><h2>Sobre</h2><p>Projeto acadêmico demonstrativo de Desenvolvimento de Interfaces.</p><a href="#inicio">Voltar ao início</a></div>
        <div><h2>Navegação</h2>{navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</div>
        <div><h2>Contato</h2><p>Professor de Inglês</p><a href="mailto:professor@askfor.project">professor@askfor.project</a><a href="https://github.com/Ananias-Gomes" target="_blank" rel="noreferrer">GitHub <ExternalLink size={13} aria-hidden="true" /></a></div>
      </div>
      <div className="footer-compliance"><p><strong>Acessibilidade:</strong> interface desenvolvida com práticas alinhadas à WCAG 2.2 AA. A validação formal com leitores de tela e ferramentas automatizadas ainda deve ser realizada.</p><p><strong>Privacidade e LGPD:</strong> este protótipo usa dados fictícios e armazenamento local no navegador. Não envie informações pessoais reais. Não há transmissão de dados para um servidor.</p></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} askfor.project · Projeto demonstrativo</span><span>Feito para apoiar o progresso, não para rotular estudantes.</span></div>
    </footer>
  );
}
