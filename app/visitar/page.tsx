import Link from "next/link";

const visitorQuestions = [
 { q: "Quando se realiza a Agriusseira 2027?", a: "A edição está prevista para 2027. As datas e os horários ainda não foram anunciados. Serão publicados nesta página e no diário de novidades quando estiverem confirmados." },
 { q: "Onde vai decorrer?", a: "A iniciativa terá lugar em Usseira, no concelho de Óbidos. A localização exata, os acessos e a informação de estacionamento serão divulgados após validação da organização." },
 { q: "A entrada é gratuita?", a: "Ainda não existem preços ou condições de entrada aprovados. Qualquer informação sobre bilhetes será comunicada oficialmente." },
 { q: "Posso levar crianças e família?", a: "A feira está a ser pensada como um ponto de encontro para diferentes gerações. As atividades, condições de acesso e informação específica para famílias serão anunciadas quando estiverem definidas." },
 { q: "Haverá estacionamento e acessibilidade?", a: "A organização terá de validar os acessos, estacionamento, circulação e condições de acessibilidade no terreno. A informação prática será publicada antes do evento." },
 { q: "Como posso acompanhar as novidades?", a: "Consulte o diário de preparação e volte a esta página. Só serão apresentados como confirmados os detalhes validados pela organização." }
];
const practical = [
 { icon: "◷", title: "Data e horários", status: "A anunciar", text: "Publicaremos os dias e horários assim que forem aprovados." },
 { icon: "⌖", title: "Localização e acessos", status: "Em preparação", text: "A localização exata e as indicações de chegada serão partilhadas mais perto da feira." },
 { icon: "P", title: "Estacionamento", status: "Em estudo", text: "As soluções de estacionamento dependem da validação do espaço e da operação." },
 { icon: "♿", title: "Acessibilidade", status: "Em estudo", text: "Estamos a considerar circulação e condições de acesso para diferentes visitantes." }
];

export default function VisitarPage() {
 return (
  <main className="visit-page">
   <header className="portal-top">
    <Link className="brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link>
    <div className="portal-top-actions"><Link className="portal-back" href="/novidades">Novidades ↗</Link><Link className="portal-back" href="/participar">Participar ↗</Link><Link className="portal-back" href="/">← Início</Link></div>
   </header>
   <section className="visit-hero">
    <div className="visit-hero-copy">
     <span className="portal-eyebrow"><span className="portal-live-dot"/> PARA QUEM QUER DESCOBRIR</span>
     <h1>Estamos a preparar<br/>um lugar para <em>todos.</em></h1>
     <p>A Agriusseira quer aproximar pessoas, famílias e o mundo agrícola. Aqui encontrará a informação necessária para preparar a sua visita, à medida que cada detalhe for confirmado.</p>
     <a className="participate-hero-link" href="#informacao">Ver informação da visita <span>↓</span></a>
    </div>
    <div className="visit-hero-image" role="img" aria-label="Campo agrícola com luz natural"/>
   </section>
   <section className="visit-info" id="informacao">
    <div className="visit-heading"><div><span className="portal-eyebrow">ANTES DE SAIR DE CASA</span><h2>Informação útil,<br/>sem surpresas.</h2></div><p>Preferimos dizer-lhe quando algo ainda está por confirmar, em vez de apresentar informação que possa induzir em erro.</p></div>
    <div className="visit-practical-grid">
     {practical.map((item)=><article className="visit-practical-card" key={item.title}><span className="visit-practical-icon">{item.icon}</span><span className="visit-practical-status">{item.status}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
    </div>
    <div className="visit-faq">
     <div><span className="portal-eyebrow">PERGUNTAS FREQUENTES</span><h2>Quer saber mais?</h2><p>As respostas serão atualizadas à medida que a organização tomar decisões.</p></div>
     <div className="visit-faq-list">{visitorQuestions.map((item)=><details key={item.q}><summary>{item.q}<span>＋</span></summary><p>{item.a}</p></details>)}</div>
    </div>
   </section>
   <section className="visit-follow">
    <span className="portal-eyebrow">ACOMPANHE A PREPARAÇÃO</span><h2>A feira começa<br/>muito antes de abrir portas.</h2><p>Veja o que já está confirmado, o que estamos a preparar e como pode fazer parte desta primeira edição.</p>
    <div><Link href="/novidades" className="discover-cta-link">Ver novidades <span>↗</span></Link><Link href="/participar" className="visit-secondary-link">Quero participar ↗</Link></div>
   </section>
   <footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link><span className="footer-tagline">O mundo da agricultura encontra-se aqui.</span><span className="footer-year">© AGRIUSSEIRA 2027</span><Link className="back-top" href="/">PÁGINA INICIAL ↗</Link></footer>
  </main>
 );
}
