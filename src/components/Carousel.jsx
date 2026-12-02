import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import slideOverview from '../assets/carousel/overview.svg';
import slideProgress from '../assets/carousel/progress.svg';
import slideLearning from '../assets/carousel/learning.svg';
import { useData } from '../context/DataContext';
import { getClassAverage, getCurrentMonth, getMonthlyScore, getStudentMetrics } from '../utils/metrics';

const featureSlides = [
  { image: slideOverview, alt: 'Ilustração de um painel com cartões de estudantes e indicadores de desempenho.', eyebrow: 'Visão organizada', title: 'Tudo o que importa em um só lugar', description: 'Acompanhe os resultados da turma sem perder de vista a jornada de cada estudante.' },
  { image: slideProgress, alt: 'Ilustração de um gráfico de evolução com uma linha de referência em sessenta por cento.', eyebrow: 'Evolução mensal', title: 'Compare resultados e identifique tendências', description: 'Veja como as seis competências evoluem e encontre pontos que merecem atenção.' },
  { image: slideLearning, alt: 'Ilustração de livros, um lápis e uma lista de atividades de aprendizagem.', eyebrow: 'Aprendizagem contínua', title: 'Transforme dados em próximos passos', description: 'Use os indicadores para planejar atividades e apoiar o desenvolvimento em inglês.' },
];

export default function Carousel({ variant = 'features' }) {
  const { students, assessments } = useData();
  const month = getCurrentMonth(assessments);
  const slides = useMemo(() => {
    if (variant !== 'highlights') return featureSlides;
    const priorityStudents = students.filter((student) => getStudentMetrics(student, assessments, month).priority);
    const criticalSkill = ['Grammar', 'Vocabulary', 'Listening', 'Speaking', 'Reading', 'Writing']
      .map((skill) => {
        const records = students.map((student) => getMonthlyScore(assessments, student.id, month, skill)).filter((score) => score !== null);
        return { skill, average: records.length ? records.reduce((sum, score) => sum + score, 0) / records.length : 0 };
      }).sort((a, b) => a.average - b.average)[0];
    const bestProgress = [...students].map((student) => ({ student, metrics: getStudentMetrics(student, assessments, month) })).sort((a, b) => b.metrics.variation - a.metrics.variation)[0];
    const average = getClassAverage(assessments, students, month);
    return [
      { image: slideProgress, alt: 'Gráfico ilustrado de evolução mensal da turma.', eyebrow: 'Panorama da turma', title: `Média geral de ${average}% em ${month}`, description: `${priorityStudents.length} de ${students.length} alunos apresentam pelo menos uma competência abaixo da meta mínima de 60%.` },
      { image: slideOverview, alt: 'Cartões ilustrados que representam as competências avaliadas.', eyebrow: 'Ponto de atenção', title: `${criticalSkill.skill} é a competência mais crítica`, description: `A média da turma nesta habilidade é de ${Math.round(criticalSkill.average)}%. Use o filtro por competência para localizar quem precisa de apoio.` },
      { image: slideLearning, alt: 'Livros e materiais de estudo representando o avanço na aprendizagem.', eyebrow: 'Destaque positivo', title: bestProgress ? `${bestProgress.student.name} teve a maior evolução` : 'Acompanhe cada avanço', description: bestProgress ? `${bestProgress.metrics.variation > 0 ? '+' : ''}${bestProgress.metrics.variation} pontos em relação ao mês anterior. O progresso também merece reconhecimento.` : 'Registre novas notas para acompanhar a evolução dos estudantes.' },
    ];
  }, [variant, students, assessments, month]);
  const [active, setActive] = useState(0);
  const safeIndex = active % slides.length;
  const slide = slides[safeIndex];
  const previous = () => setActive((index) => (index - 1 + slides.length) % slides.length);
  const next = () => setActive((index) => (index + 1) % slides.length);
  const headingId = variant === 'highlights' ? 'monthly-highlights-title' : 'features-carousel-title';

  return (
    <section className={`carousel-panel ${variant === 'highlights' ? 'highlights-carousel' : ''}`} id={variant === 'highlights' ? 'destaques' : 'recursos'} aria-labelledby={headingId} tabIndex={0} onKeyDown={(event) => { if (event.key === 'ArrowLeft') { event.preventDefault(); previous(); } if (event.key === 'ArrowRight') { event.preventDefault(); next(); } }}>
      {variant === 'highlights' && <div className="carousel-section-heading"><span className="eyebrow">Panorama da aprendizagem</span><h2 id={headingId}>Destaques do mês</h2></div>}
      {variant === 'features' && <h2 className="visually-hidden" id={headingId}>Conheça os recursos da plataforma</h2>}
      <div className="carousel-inner">
        <div className="carousel-visual"><img src={slide.image} alt={slide.alt} className="carousel-image" /></div>
        <div className="carousel-copy" aria-live="polite" aria-atomic="true">
          <span className="eyebrow">{slide.eyebrow}</span><h3>{slide.title}</h3><p>{slide.description}</p>
        </div>
      </div>
      <div className="carousel-controls">
        <button className="icon-button" type="button" onClick={previous} aria-label={variant === 'highlights' ? 'Destaque anterior' : 'Slide anterior'}><ArrowLeft size={19} /></button>
        <div className="carousel-dots" aria-label={`Slide ${safeIndex + 1} de ${slides.length}`}>
          {slides.map((item, index) => <button key={`${item.title}-${index}`} type="button" className={`carousel-dot ${index === safeIndex ? 'is-active' : ''}`} onClick={() => setActive(index)} aria-label={`Ir para o slide ${index + 1}`} aria-current={index === safeIndex ? 'true' : undefined} />)}
        </div>
        <span className="carousel-count">Destaque {safeIndex + 1} de {slides.length}</span>
        <button className="icon-button" type="button" onClick={next} aria-label={variant === 'highlights' ? 'Próximo destaque' : 'Próximo slide'}><ArrowRight size={19} /></button>
      </div>
      <p className="visually-hidden">Use os botões anterior e próximo para navegar. O carrossel não avança automaticamente.</p>
    </section>
  );
}
