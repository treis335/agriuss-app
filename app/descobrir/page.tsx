"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const areas = [
  { id: "maquinas", type: "Tecnologia", number: "01", icon: "⚙", title: "Máquinas e equipamentos", text: "Conhecer equipamentos, ferramentas e soluções que ajudam o trabalho agrícola.", detail: "Um espaço pensado para demonstrações, novidades e contacto direto com empresas do setor.", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85" },
  { id: "producao", type: "Produção", number: "02", icon: "✿", title: "Produtos e produtores", text: "Dar palco a quem produz, transforma e leva os sabores da região mais longe.", detail: "Uma oportunidade para descobrir produtos, conhecer histórias e valorizar o trabalho local.", image: "https://images.unsplash.com/photo-1499529112087-3cb3b73b7?auto=format&fit=crop&w=1200&q=85" },
  { id: "empresas", type: "Negócios", number: "03", icon: "↗", title: "Empresas e serviços", text: "Encontrar empresas, marcas e serviços ligados ao mundo agrícola.", detail: "Um ponto de encontro para criar contactos, apresentar soluções e abrir novas oportunidades.", image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=85" },
  { id: "conhecimento", type: "Aprender", number: "04", icon: "✳", title: "Conhecimento e inovação", text: "Partilhar ideias, experiências e novas formas de olhar para a agricultura.", detail: "Conversas, partilhas e possíveis momentos de aprendizagem, a definir com a organização.", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=85" },
  { id: "familia", type: "Comunidade", number: "05", icon: "♡", title: "Experiências para todos", text: "Criar motivos para famílias e visitantes de todas as idades se juntarem.", detail: "Atividades e experiências são possibilidades em estudo, ainda sem programa confirmado.", image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=85" },
  { id: "territorio", type: "Território", number: "06", icon: "⌖", title: "O território em destaque", text: "Celebrar a região, as pessoas e a ligação entre agricultura e comunidade.", detail: "A feira quer aproximar o mundo rural e a comunidade, valorizando quem faz parte dele.", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85" }
];

const filters = ["Tudo", "Tecnologia", "Produção", "Negócios", "Aprender", "Comunidade", "Território"];

export default function DiscoverPage() {
  const [filter, setFilter] = useState("Tudo");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => areas.filter((area) => (filter === "Tudo" || area.type === filter) && (area.title + " " + area.text + " " + area.type).toLowerCase().includes(query.toLowerCase())), [filter, query]);

  return (
    <main className="discover-page">
      <header className="portal-top">
        <Link className="brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link>
        <Link className="portal-back" href="/portal">Portal de participação ↗</Link>
      </header>
      <section className="discover-hero">
        <div className="discover-hero-copy">
          <span className="portal-eyebrow"><span className="portal-live-dot" /> DESCOBRIR A AGRIUSSEIRA</span>
          <h1>Um mundo<br/>de coisas para<br/><em>descobrir.</em></h1>
          <p>Queremos juntar num só lugar pessoas, empresas, produtos, conhecimento e experiências ligadas à agricultura.</p>
          <span className="discover-status">PRIMEIRA EDIÇÃO EM PREPARAÇÃO · 2027</span>
        </div>
        <div className="discover-hero-image" role="img" aria-label="Paisagem agrícola" />
      </section>
      <section className="discover-content">
        <div className="discover-heading">
          <div><span className="portal-eyebrow">IDEIAS PARA UMA FEIRA DE TODOS</span><h2>O que poderá encontrar?</h2></div>
          <p>Explore as áreas que estamos a estudar. A programação final será anunciada depois de aprovada pela organização.</p>
        </div>
        <div className="discover-tools">
          <div className="discover-filters" aria-label="Filtrar áreas">
            {filters.map((item) => <button key={item} type="button" className={filter === item ? "discover-filter active" : "discover-filter"} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
          </div>
          <label className="discover-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Procurar uma área..." aria-label="Procurar uma área"/></label>
        </div>
        <div className="discover-grid" aria-live="polite">
          {visible.map((area) => <article className="discover-card" key={area.id}>
            <div className="discover-card-image" style={{ backgroundImage: "url('" + area.image + "')" }}><span>{area.number} / ÁREA EM ESTUDO</span><b>{area.icon}</b></div>
            <div className="discover-card-body"><span className="discover-category">{area.type}</span><h3>{area.title}</h3><p>{area.text}</p><details><summary>Descobrir mais <span>＋</span></summary><p>{area.detail}</p></details></div>
          </article>)}
          {visible.length === 0 && <div className="discover-empty"><strong>Não encontrámos essa área.</strong><p>Experimente outra palavra ou escolha “Tudo”.</p><button onClick={() => {setFilter("Tudo");setQuery("");}}>Limpar pesquisa ↗</button></div>}
        </div>
        <p className="discover-disclaimer">Estas áreas são ideias em desenvolvimento e não representam um programa confirmado, expositores inscritos ou atividades já contratadas.</p>
      </section>
      <section className="discover-cta"><div><span className="portal-eyebrow">FAÇA PARTE DESTA CONSTRUÇÃO</span><h2>Falta aqui<br/><em>a sua ideia.</em></h2><p>Conhece uma empresa, és produtor ou tens uma atividade que gostavas de trazer? Queremos ouvir-te.</p></div><Link href="/portal" className="discover-cta-link">Ver como participar <span>↗</span></Link></section>
      <footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link><span className="footer-tagline">O mundo da agricultura encontra-se aqui.</span><span className="footer-year">© AGRIUSSEIRA 2027</span><Link className="back-top" href="/">PÁGINA INICIAL ↑</Link></footer>
    </main>
  );
}
