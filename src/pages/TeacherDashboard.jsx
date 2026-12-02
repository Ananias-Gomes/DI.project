import { BookOpenCheck, BarChart3, Target, RotateCcw, ArrowRight } from 'lucide-react';
import KpiCards from '../components/KpiCards';
import GradeForm from '../components/GradeForm';
import StudentsSection from '../components/StudentsSection';
import EvolutionChart from '../components/EvolutionChart';
import Carousel from '../components/Carousel';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import { useData } from '../context/DataContext';
import { getCurrentMonth } from '../utils/metrics';

const howItWorks = [
  { icon: BookOpenCheck, title: 'Registre os resultados', text: 'Lance notas de atividades e provas, sempre ligadas a uma competência e a um mês de referência.' },
  { icon: BarChart3, title: 'Compare os meses', text: 'O sistema calcula as médias por habilidade e mostra a variação em pontos ao longo do tempo.' },
  { icon: Target, title: 'Reforce o que falta', text: 'Resultados abaixo de 60% recebem indicação de prioridade para orientar o planejamento.' },
];

export default function TeacherDashboard({ profile }) {
  const { assessments, restoreDemoData } = useData();
  const month = getCurrentMonth(assessments);

  const resetData = () => {
    if (window.confirm('Restaurar os dados originais de demonstração? As notas e mensagens adicionadas neste navegador serão apagadas.')) {
      restoreDemoData();
    }
  };

  return (
    <>
      <main id="conteudo" tabIndex="-1" className="dashboard-main">
        <section className="hero-section" id="inicio" aria-labelledby="teacher-hero-title">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">Painel do professor · {month}</span>
            <h1 id="teacher-hero-title">O progresso fica mais claro quando você acompanha cada etapa.</h1>
            <p>Organize o desempenho da turma, identifique as competências que precisam de atenção e transforme resultados em ações de aprendizagem.</p>
            <div className="hero-actions"><a className="button button-primary" href="#alunos">Ver alunos <ArrowRight size={17} aria-hidden="true" /></a><a className="button button-secondary" href="#evolucao">Ver dashboard</a></div>
          </div>
          <div className="hero-visual" aria-label="Ilustração de um quadro com indicadores de progresso"><div className="hero-visual-top"><span>Mapa de progresso</span><span className="status-pill">Atualizado</span></div><div className="hero-visual-score"><span>Média da turma</span><strong>60<small>%</small></strong><div className="hero-mini-bars"><i /><i /><i /><i /><i /><i /></div></div><div className="hero-visual-bottom"><span>Grammar</span><b>Vocabulary</b><span>Listening</span></div></div>
        </section>

        <section className="section-block how-section" aria-labelledby="how-title">
          <div className="section-heading"><div><span className="eyebrow">Fluxo de acompanhamento</span><h2 id="how-title">Como funciona</h2></div><span className="section-count">3 passos</span></div>
          <div className="how-grid">{howItWorks.map(({ icon: Icon, title, text }, index) => <article className="how-card" key={title}><span className="how-number">0{index + 1}</span><span className="how-icon"><Icon size={22} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <div className="dashboard-section-heading"><div><span className="eyebrow">Visão geral</span><h2>Resumo da turma</h2></div><span className="data-label">Dados de demonstração</span></div>
        <KpiCards />

        <GradeForm />
        <StudentsSection month={month} />
        <EvolutionChart />
        <Carousel variant="highlights" />
        <ContactForm profile={profile} />
        <div className="restore-row"><span>Está explorando o protótipo? Você pode voltar aos dados iniciais a qualquer momento.</span><button className="restore-button" type="button" onClick={resetData}><RotateCcw size={15} aria-hidden="true" /> Restaurar dados de demonstração</button></div>
      </main>
      <Footer profile={profile} />
    </>
  );
}
