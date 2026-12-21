import Link from "next/link";

const paths = [
  { n: "01", icon: "▦", title: "Quero expor", text: "Apresentar a minha empresa, equipamentos, serviços ou soluções ligadas à agricultura.", detail: "Para empresas, marcas, comerciantes e profissionais.", href: "/portal", action: "Ver como participar" },
  { n: "02", icon: "✿", title: "Sou produtor", text: "Dar a conhecer os meus produtos, a minha produção e o trabalho que desenvolvo.", detail: "Para agricultores, produtores locais e projetos do território.", href: "/portal", action: "Conhecer este percurso" },
  { n: "03", icon: "✳", title: "Quero apoiar", text: "Contribuir para que esta primeira edição ganhe vida, com apoio financeiro ou recursos.", detail: "Para empresas, instituições e marcas.", href: "/patrocinar", action: "Ver oportunidades" },
  { n: "04", icon: "＋", title: "Tenho uma ideia", text: "Propor uma demonstração, atividade, oficina, conversa ou experiência.", detail: "Não precisa de ter tudo definido. Comece por explicar a ideia.", href: "/portal", action: "Partilhar uma ideia" },
  { n: "05", icon: "♥", title: "Quero ajudar", text: "Disponibilizar algum tempo, competências ou apoio prático à organização.", detail: "A participação de pessoas da comunidade será importante.", href: "/portal", action: "Falar com a organização" },
];

export default function ParticiparPage() {
  return (
    <main className="participate-page">
      <header className="portal-top">
        <Link className="brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link>
        <div className="portal-top-actions"><Link className="portal-back" href="/visitar">Visitar ↗</Link><Link className="portal-back" href="/novidades">Novidades ↗</Link><Link className="portal-back" href="/portal">Portal ↗</Link><Link className="portal-back" href="/">← Início</Link></div>
      </header>

      <section className="participate-hero">
        <div className="participate-hero-copy">
          <span className="portal-eyebrow"><span className="portal-live-dot" /> A FEIRA FAZ-SE COM TODOS</span>
          <h1>Há muitas formas<br/>de <em>fazer parte.</em></h1>
          <p>Uma empresa, um produtor, uma associação ou simplesmente alguém com vontade de ajudar. A Agriusseira está a ser construída com a comunidade.</p>
          <a className="participate-hero-link" href="#formas">Descobrir como participar <span>↓</span></a>
        </div>
        <div className="participate-hero-image" role="img" aria-label="Paisagem agrícola com campos verdes"/>
      </section>

      <section className="participate-options" id="formas">
        <div className="participate-options-heading">
          <div><span className="portal-eyebrow">ESCOLHA O SEU CAMINHO</span><h2>O seu contributo<br/>pode começar aqui.</h2></div>
          <p>Não precisa de conhecer os procedimentos nem de ter uma proposta fechada. Escolha a opção mais próxima daquilo que gostaria de fazer.</p>
        </div>
        <div className="participate-path-list">
          {paths.map((path) => (
            <article className="participate-path" key={path.n}>
              <span className="participate-path-number">{path.n}</span>
              <span className="participate-path-icon" aria-hidden="true">{path.icon}</span>
              <div className="participate-path-copy"><h3>{path.title}</h3><p>{path.text}</p><small>{path.detail}</small></div>
              <Link href={path.href} className="participate-path-action">{path.action}<span>↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="participate-note">
        <span className="portal-eyebrow">UMA NOTA IMPORTANTE</span>
        <h2>Estamos a preparar<br/>a primeira edição.</h2>
        <p>As datas, condições de participação, espaços disponíveis e programa ainda não foram anunciados. Nesta fase, estas páginas ajudam a perceber o interesse e a orientar cada pessoa. Os formulários apresentados no site são demonstrativos e ainda não enviam nem guardam dados.</p>
        <Link href="/novidades" className="discover-cta-link">Acompanhar a preparação <span>↗</span></Link>
      </section>

      <footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link><span className="footer-tagline">O mundo da agricultura encontra-se aqui.</span><span className="footer-year">© AGRIUSSEIRA 2027</span><Link className="back-top" href="/">PÁGINA INICIAL ↗</Link></footer>
    </main>
  );
}
