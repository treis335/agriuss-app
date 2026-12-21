"use client";

import { useState } from "react";

const themes = [
  {
    number: "01",
    title: "Máquinas & tecnologia",
    description: "Equipamentos, maquinaria e soluções que estão a transformar o trabalho no campo.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
    className: "theme-large",
  },
  {
    number: "02",
    title: "Empresas & inovação",
    description: "Marcas, serviços e novas ideias para uma agricultura mais preparada para o futuro.",
    image: "https://images.unsplash.com/photo-1499529112087-3cb3b73 дуня?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    number: "03",
    title: "Produtores & território",
    description: "Quem produz, transforma e dá identidade à agricultura da nossa região.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Agriusseira — início">
          <span className="brand-mark">A<span>.</span></span>
          <span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>A feira</a>
          <a href="#experiencias" onClick={() => setMenuOpen(false)}>O que vais encontrar</a>
          <a href="#participar" onClick={() => setMenuOpen(false)}>Participar</a>
          <a className="nav-cta" href="#contacto" onClick={() => setMenuOpen(false)}>Fala connosco <span>↗</span></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light"><span className="eyebrow-dot" /> USSEIRA, ÓBIDOS <span className="eyebrow-line" /> 2027</div>
          <h1>O futuro<br />cultiva-se <em>juntos.</em></h1>
          <div className="hero-bottom">
            <p>O mundo da agricultura<br />encontra-se aqui.</p>
            <a href="#sobre" className="round-link" aria-label="Descobrir a feira">↓</a>
          </div>
        </div>
        <div className="hero-index">01 / 04</div>
        <div className="hero-vertical">AGRICULTURA · COMUNIDADE · FUTURO</div>
      </section>

      <section className="intro section-wrap" id="sobre">
        <div className="section-kicker"><span>01</span> UMA FEIRA. MUITAS POSSIBILIDADES.</div>
        <div className="intro-grid">
          <h2>As raízes<br />são nossas.<br /><em>O futuro também.</em></h2>
          <div className="intro-copy">
            <p className="lead">Há um mundo inteiro a acontecer à volta da agricultura. Queremos juntá-lo num só lugar.</p>
            <p>A Agriusseira nasce para aproximar quem produz, quem transforma, quem investiga e quem acredita no potencial do mundo rural. Três dias — ou mais — de encontros, conhecimento e descoberta, em Usseira, Óbidos.</p>
            <span className="note">CONCEITO EM DESENVOLVIMENTO · 2027</span>
          </div>
        </div>
        <div className="intro-stats">
          <div><strong>01</strong><span>lugar de encontro</span></div>
          <div><strong>∞</strong><span>ideias para descobrir</span></div>
          <div><strong>2027</strong><span>o ano em que começa</span></div>
        </div>
      </section>

      <section className="themes-section" id="experiencias">
        <div className="section-wrap">
          <div className="section-kicker light"><span>02</span> UM CAMPO DE POSSIBILIDADES</div>
          <div className="themes-heading">
            <h2>O campo é<br /><em>de todos.</em></h2>
            <p>Uma experiência pensada para cruzar setores, partilhar conhecimento e dar palco à energia agrícola da região.</p>
          </div>
          <div className="theme-grid">
            <article className="theme-card theme-large">
              <div className="theme-photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85')" }} />
              <div className="theme-overlay" />
              <div className="theme-info"><span>01 / ÁREA A EXPLORAR</span><h3>Máquinas &<br />tecnologia</h3><p>Equipamentos, maquinaria e soluções para o trabalho no campo.</p></div>
              <span className="theme-arrow">↗</span>
            </article>
            <article className="theme-card">
              <div className="theme-photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499529112087-3cb3b73b7?auto=format&fit=crop&w=1000&q=85')" }} />
              <div className="theme-overlay" />
              <div className="theme-info"><span>02 / ÁREA A EXPLORAR</span><h3>Empresas &<br />inovação</h3><p>Marcas, serviços e ideias para o futuro.</p></div>
              <span className="theme-arrow">↗</span>
            </article>
            <article className="theme-card">
              <div className="theme-photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=85')" }} />
              <div className="theme-overlay" />
              <div className="theme-info"><span>03 / ÁREA A EXPLORAR</span><h3>Produtores &<br />território</h3><p>Quem produz e dá identidade à nossa região.</p></div>
              <span className="theme-arrow">↗</span>
            </article>
          </div>
          <p className="themes-disclaimer">Áreas temáticas em estudo. A configuração final será anunciada após validação da organização.</p>
        </div>
      </section>

      <section className="statement">
        <div className="statement-image" />
        <div className="statement-content">
          <span className="section-kicker"><span>03</span> MAIS DO QUE UMA FEIRA</span>
          <h2>O melhor da<br />agricultura<br /><em>acontece quando<br />nos juntamos.</em></h2>
          <p>Um ponto de encontro para criar ligações, abrir portas e fazer crescer oportunidades.</p>
        </div>
        <span className="statement-side">USSEIRA · ÓBIDOS · PORTUGAL</span>
      </section>

      <section className="participate section-wrap" id="participar">
        <div className="section-kicker"><span>04</span> FAZ PARTE DESTA PRIMEIRA EDIÇÃO</div>
        <div className="participate-head">
          <h2>Há espaço<br />para <em>ti.</em></h2>
          <p>Estamos a construir a Agriusseira 2027. Se tens uma marca, um projeto, uma ideia ou vontade de apoiar, queremos conhecer-te.</p>
        </div>
        <div className="participate-links">
          <a href="#contacto"><span className="participate-number">01</span><span className="participate-label">Quero patrocinar</span><span className="participate-arrow">↗</span></a>
          <a href="#contacto"><span className="participate-number">02</span><span className="participate-label">Quero expor</span><span className="participate-arrow">↗</span></a>
          <a href="#contacto"><span className="participate-number">03</span><span className="participate-label">Quero propor uma atividade</span><span className="participate-arrow">↗</span></a>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-wrap">
          <div className="contact-copy">
            <span className="section-kicker light"><span>05</span> VAMOS CONVERSAR?</span>
            <h2>O próximo<br />passo começa<br /><em>aqui.</em></h2>
            <p>Conta-nos o que tens em mente. Estamos disponíveis para conversar sobre parcerias, participação e ideias.</p>
            <span className="contact-location">USSEIRA, ÓBIDOS · PORTUGAL</span>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="form-success"><span>✓</span><h3>Obrigado pelo interesse.</h3><p>O formulário está em modo de demonstração. O envio real será ativado quando o contacto oficial estiver definido.</p><button type="button" onClick={() => setSubmitted(false)}>Enviar outra mensagem ↗</button></div>
            ) : (
              <>
                <label>O TEU NOME<input name="name" placeholder="Como te chamas?" required /></label>
                <label>EMAIL<input name="email" type="email" placeholder="O teu endereço de email" required /></label>
                <label>QUERO FALAR SOBRE<select name="subject" defaultValue="" required><option value="" disabled>Escolhe uma opção</option><option>Patrocínio</option><option>Exposição</option><option>Atividade ou demonstração</option><option>Parceria</option><option>Outro assunto</option></select></label>
                <label>A TUA MENSAGEM<textarea name="message" rows={3} placeholder="Conta-nos um pouco mais..." required /></label>
                <button className="submit-button" type="submit">Enviar mensagem <span>↗</span></button>
                <p className="form-note">Formulário demonstrativo. O envio de mensagens será ativado após definição dos contactos oficiais e da política de privacidade.</p>
              </>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></a>
        <span className="footer-tagline">O mundo da agricultura encontra-se aqui.</span>
        <span className="footer-year">© AGRIUSSEIRA 2027</span>
        <a className="back-top" href="#">VOLTAR AO TOPO ↑</a>
      </footer>
    </main>
  );
}
