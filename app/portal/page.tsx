import Link from "next/link";

const areas = [
  { n:"01", title:"Sou visitante", text:"Descubra a feira, acompanhe novidades e prepare a sua visita.", href:"/#sobre", action:"Descobrir a feira" },
  { n:"02", title:"Quero expor", text:"Apresente a sua empresa, produtos, equipamentos ou serviços.", href:"/patrocinar#proposta", action:"Manifestar interesse" },
  { n:"03", title:"Quero patrocinar", text:"Conheça as oportunidades de parceria e associe a sua marca à iniciativa.", href:"/patrocinar", action:"Conhecer patrocínios" },
  { n:"04", title:"Quero propor uma atividade", text:"Partilhe uma demonstração, conversa, experiência ou iniciativa.", href:"/patrocinar#proposta", action:"Falar com a organização" },
  { n:"05", title:"Sou parceiro", text:"Explore formas de colaboração institucional, técnica ou logística.", href:"/patrocinar#proposta", action:"Propor colaboração" },
  { n:"06", title:"Faço parte da organização", text:"A área interna de trabalho está em preparação e será disponibilizada com acesso autenticado.", href:"mailto:", action:"Área em preparação" },
];

export default function PortalPage() {
  return <main className="portal-page">
    <header className="portal-top"><Link className="brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link><Link className="portal-back" href="/">← Página inicial</Link></header>
    <section className="portal-shell">
      <span className="portal-eyebrow">UM PORTAL ABERTO A TODOS</span>
      <h1 className="portal-title">Há muitas formas<br/>de fazer parte.</h1>
      <p className="portal-lead">A Agriusseira constrói-se em conjunto. Este é o ponto de entrada para quem visita, expõe, patrocina, partilha conhecimento ou ajuda a organizar.</p>
      <div className="portal-grid">{areas.map(area=><article className="portal-card" key={area.n}><div><small>{area.n} / PARTICIPAÇÃO</small><h2>{area.title}</h2><p>{area.text}</p></div><Link href={area.href}>{area.action} ↗</Link></article>)}</div>
    </section>
    <footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link><span className="footer-tagline">O mundo da agricultura encontra-se aqui.</span><Link className="back-top" href="/patrocinar">PATROCINAR ↗</Link></footer>
  </main>;
}
