"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function SponsorPage() {
  const [sent, setSent] = useState(false);
  const [level, setLevel] = useState("Quero conhecer as possibilidades");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return <main className="portal-page">
    <header className="portal-top">
      <Link className="brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link>
      <Link className="portal-back" href="/">← Voltar à feira</Link>
    </header>
    <section className="sponsor-hero">
      <div className="sponsor-hero-inner">
        <span className="portal-eyebrow" style={{color:"#d4ef6a"}}>PARCERIAS · AGRIUSSEIRA 2027</span>
        <h1>A sua marca pode ajudar a <em>cultivar o futuro.</em></h1>
        <p>Associe a sua empresa a um novo ponto de encontro para a agricultura, o território e a comunidade. Estamos a construir a primeira edição — e queremos fazê-lo com parceiros que queiram fazer parte desde o início.</p>
        <div className="sponsor-actions">
          <a className="sponsor-button" href="#proposta">Explorar parceria <span>↗</span></a>
          <a className="sponsor-button secondary" href="#oportunidades">Ver oportunidades <span>↓</span></a>
        </div>
      </div>
    </section>
    <section className="sponsor-section" id="oportunidades">
      <span className="portal-eyebrow">PORQUÊ ESTAR PRESENTE</span>
      <h2>Mais do que visibilidade.<br/>Uma ligação ao território.</h2>
      <p className="sponsor-section-intro">A parceria pode aproximar a sua marca de profissionais, produtores, empresas, famílias e decisores ligados ao mundo rural. A dimensão, o público e os canais de comunicação serão definidos e validados pela organização — sem promessas de alcance que ainda não podemos comprovar.</p>
      <div className="sponsor-benefits">
        <article className="sponsor-benefit"><span>01 / MARCA</span><h3>Presença com significado</h3><p>Associe a sua marca a uma iniciativa que valoriza a agricultura, a inovação e a economia local.</p></article>
        <article className="sponsor-benefit"><span>02 / RELAÇÃO</span><h3>Contacto direto</h3><p>Crie oportunidades de contacto com empresas, produtores, profissionais e visitantes.</p></article>
        <article className="sponsor-benefit"><span>03 / EXPERIÊNCIA</span><h3>Ative a sua marca</h3><p>Explore presença no recinto, demonstrações, conteúdos ou experiências — mediante validação e disponibilidade.</p></article>
      </div>
    </section>
    <section className="sponsor-section" style={{paddingTop:20}}>
      <span className="portal-eyebrow">FORMAS DE COLABORAR</span>
      <h2>Uma parceria à medida<br/>dos seus objetivos.</h2>
      <p className="sponsor-section-intro">Os níveis abaixo são uma estrutura inicial para conversarmos. Valores, contrapartidas, exclusividades, inventário e disponibilidade ainda não estão aprovados nem são uma oferta comercial vinculativa.</p>
      <div className="sponsor-tiers">
        <article className="sponsor-tier"><small>01 / PRESENÇA</small><h3>Parceiro</h3><p>Para empresas que querem apoiar a iniciativa e estar associadas ao projeto.</p><ul><li>Reconhecimento como parceiro, sujeito a aprovação</li><li>Possíveis menções nos canais da feira</li><li>Contrapartidas a definir</li></ul><a href="#proposta" onClick={()=>setLevel("Parceiro")}>Tenho interesse ↗</a></article>
        <article className="sponsor-tier featured"><small>02 / DESTAQUE</small><h3>Patrocinador</h3><p>Para marcas que procuram uma presença mais relevante e ativa.</p><ul><li>Possível destaque de marca</li><li>Oportunidades de ativação e presença</li><li>Plano de visibilidade personalizado</li></ul><a href="#proposta" onClick={()=>setLevel("Patrocinador")}>Tenho interesse ↗</a></article>
        <article className="sponsor-tier"><small>03 / ESTRATÉGICO</small><h3>Parceiro principal</h3><p>Para organizações interessadas em construir uma ligação estratégica à feira.</p><ul><li>Possível associação de destaque</li><li>Ativação de marca a negociar</li><li>Condições e exclusividade sujeitas a acordo</li></ul><a href="#proposta" onClick={()=>setLevel("Parceiro principal")}>Tenho interesse ↗</a></article>
      </div>
    </section>
    <section className="sponsor-section" style={{paddingTop:15,paddingBottom:90}}>
      <span className="portal-eyebrow">SIMPLES E TRANSPARENTE</span><h2>Da primeira conversa<br/>à parceria.</h2>
      <div className="sponsor-process">
        {["Conhecemos a sua marca","Percebemos os objetivos","Desenhamos uma proposta","Formalizamos a parceria"].map((item,i)=><article className="sponsor-step" key={item}><b>0{i+1}</b><h3>{item}</h3><p>{["Partilhe connosco a empresa e o que procura.","Falamos sobre público, presença e prioridades.","Recebe uma proposta ajustada e sujeita a validação.","Acordamos condições, entregáveis e próximos passos."][i]}</p></article>)}
      </div>
    </section>
    <section className="sponsor-form-section" id="proposta">
      <div className="sponsor-form-wrap">
        <span className="portal-eyebrow">VAMOS CONVERSAR</span><h2>Comece por nos<br/>contar a sua ideia.</h2>
        <p className="sponsor-section-intro">Este primeiro contacto não representa um compromisso. Serve para percebermos o interesse e prepararmos uma conversa adequada.</p>
        {sent ? <div className="sponsor-confirm"><h3>Obrigado pelo interesse.</h3><p>Este formulário ainda está em demonstração e não enviou nem guardou os seus dados. A ligação segura ao sistema de candidaturas será ativada antes da abertura oficial.</p><Link className="sponsor-button" href="/">Voltar à feira ↗</Link></div> :
        <form className="sponsor-form" onSubmit={submit}>
          <label>EMPRESA / ORGANIZAÇÃO<input name="company" required placeholder="Nome da empresa"/></label>
          <label>WEBSITE (OPCIONAL)<input name="website" type="url" placeholder="https://"/></label>
          <label>NOME DO CONTACTO<input name="contact" required placeholder="Nome e apelido"/></label>
          <label>EMAIL PROFISSIONAL<input name="email" type="email" required placeholder="nome@empresa.pt"/></label>
          <label>TELEFONE (OPCIONAL)<input name="phone" type="tel" placeholder="+351"/></label>
          <label>ÁREA DE ATIVIDADE<input name="sector" required placeholder="Ex.: maquinaria, agricultura, serviços"/></label>
          <label className="wide">QUE TIPO DE PARCERIA PROCURA?
            <select value={level} onChange={e=>setLevel(e.target.value)}><option>Quero conhecer as possibilidades</option><option>Parceiro</option><option>Patrocinador</option><option>Parceiro principal</option><option>Parceria em espécie / serviços</option><option>Outra proposta</option></select>
          </label>
          <label className="wide">OBJETIVOS OU IDEIAS<textarea name="message" rows={4} placeholder="Conte-nos o que gostaria de alcançar com esta parceria..."/></label>
          <button type="submit">Preparar o meu contacto <span style={{float:"right"}}>↗</span></button>
        </form>}
        <p className="sponsor-legal">Demonstração: não introduza dados reais enquanto o formulário não estiver ligado a um serviço seguro, com informação de privacidade e consentimento adequados.</p>
      </div>
    </section>
    <footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link><span className="footer-tagline">O mundo da agricultura encontra-se aqui.</span><Link className="back-top" href="/portal">ENTRAR NO PORTAL ↗</Link></footer>
  </main>;
}
