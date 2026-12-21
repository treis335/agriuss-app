"use client";

import { useState } from "react";
import Link from "next/link";

const journeys = [
  {
    id: "visitante",
    number: "01",
    symbol: "⌖",
    title: "Quero visitar",
    short: "Descobrir a feira e preparar a minha visita.",
    heading: "Venha descobrir a Agriusseira.",
    description: "Estamos a preparar um ponto de encontro para famílias, curiosos e todos os que gostam do mundo rural. Aqui poderá acompanhar as novidades e, quando estiverem confirmadas, consultar datas, horários, acessos e atividades.",
    steps: ["Acompanhe as novidades da feira.", "Consulte as informações da visita quando forem anunciadas.", "Partilhe a feira com amigos e família."],
    action: "Ver a feira",
    href: "/#sobre",
    note: "As datas e os detalhes da visita ainda serão anunciados."
  },
  {
    id: "expositor",
    number: "02",
    symbol: "▦",
    title: "Quero ter um espaço",
    short: "Mostrar a minha empresa, produtos ou equipamentos.",
    heading: "Dê a conhecer o que faz.",
    description: "Tem uma empresa, produz, vende equipamentos ou presta serviços ligados à agricultura? Conte-nos um pouco sobre a sua atividade. A organização poderá depois conversar consigo sobre as possibilidades de exposição.",
    steps: ["Diga-nos quem é e o que pretende apresentar.", "A organização analisa o seu interesse.", "Se houver enquadramento, será contactado para conversar sobre espaço e condições."],
    action: "Manifestar interesse",
    href: "/patrocinar#proposta",
    note: "A manifestação de interesse não garante um espaço. Localização, disponibilidade e condições serão confirmadas pela organização."
  },
  {
    id: "patrocinador",
    number: "03",
    symbol: "✳",
    title: "Quero apoiar",
    short: "Ajudar a feira através da minha empresa ou marca.",
    heading: "Ajude esta iniciativa a crescer.",
    description: "O apoio de empresas e instituições será importante para tornar a primeira edição possível. Pode apoiar financeiramente, disponibilizar materiais, serviços ou propor uma parceria.",
    steps: ["Conheça as formas de colaboração.", "Explique-nos como gostaria de apoiar.", "A organização prepara uma conversa e uma proposta adequada."],
    action: "Conhecer oportunidades",
    href: "/patrocinar",
    note: "Os níveis apresentados são uma base de conversa. Valores e contrapartidas ainda não estão aprovados."
  },
  {
    id: "produtor",
    number: "04",
    symbol: "✿",
    title: "Sou produtor",
    short: "Dar visibilidade aos meus produtos e ao meu trabalho.",
    heading: "O seu trabalho merece ser conhecido.",
    description: "Produz fruta, legumes, vinho, mel, azeite, plantas ou outros produtos? Queremos conhecer quem dá vida ao território e perceber como poderá participar nesta iniciativa.",
    steps: ["Conte-nos o que produz.", "Indique como gostaria de participar.", "A equipa entra em contacto para avaliar possibilidades."],
    action: "Quero participar",
    href: "/patrocinar#proposta",
    note: "As formas de participação para produtores estão em preparação."
  },
  {
    id: "atividade",
    number: "05",
    symbol: "＋",
    title: "Tenho uma ideia",
    short: "Propor uma demonstração, conversa ou atividade.",
    heading: "Uma boa ideia pode fazer parte da feira.",
    description: "Tem uma atividade, demonstração, oficina, conversa ou experiência que gostava de trazer à Agriusseira? Explique-nos a ideia, mesmo que ainda esteja numa fase inicial.",
    steps: ["Descreva a sua ideia de forma simples.", "Diga-nos de que precisa para a concretizar.", "A organização avalia consigo os próximos passos."],
    action: "Propor uma ideia",
    href: "/patrocinar#proposta",
    note: "Todas as atividades dependem de análise, espaço, segurança e aprovação da organização."
  },
  {
    id: "parceiro",
    number: "06",
    symbol: "↗",
    title: "Quero ser parceiro",
    short: "Colaborar com conhecimento, recursos ou contactos.",
    heading: "Há muitas formas de colaborar.",
    description: "Associações, entidades, escolas, instituições e empresas podem ajudar com conhecimento, divulgação, recursos ou apoio técnico. Conte-nos o que tem em mente.",
    steps: ["Escolha a área em que pode colaborar.", "Partilhe os seus contactos e a sua proposta.", "A equipa conversa consigo sobre uma possível colaboração."],
    action: "Falar sobre parceria",
    href: "/patrocinar#proposta",
    note: "As parcerias serão avaliadas caso a caso e formalizadas pela organização."
  },
  {
    id: "organizacao",
    number: "07",
    symbol: "⚙",
    title: "Faço parte da equipa",
    short: "Aceder às ferramentas internas da organização.",
    heading: "A área da equipa está a ser preparada.",
    description: "Estamos a desenhar um espaço de trabalho para organizar tarefas, contactos, candidaturas, documentos e informação da feira. O acesso será disponibilizado apenas aos membros autorizados.",
    steps: ["A área interna está em desenvolvimento.", "O acesso será feito com convite da organização.", "Os dados e permissões serão definidos antes da abertura."],
    action: "Voltar à página inicial",
    href: "/",
    note: "Esta área ainda não está disponível. Não existe, por enquanto, autenticação ou gestão interna de candidaturas."
  }
];

const questions = [
  { q: "Já posso inscrever a minha empresa?", a: "Pode manifestar interesse através do formulário. Nesta fase, o formulário é apenas demonstrativo e ainda não envia nem guarda dados. A inscrição oficial será anunciada quando o processo estiver preparado." },
  { q: "A feira já tem datas confirmadas?", a: "Ainda não. A edição está prevista para 2027, mas as datas e a duração serão anunciadas pela organização quando estiverem confirmadas." },
  { q: "Tenho de pagar para participar?", a: "As condições de participação ainda não estão definidas. Não existem preços ou taxas aprovados nesta fase." },
  { q: "Não sei bem em que categoria me encaixo. Posso falar convosco?", a: "Claro. Escolha a opção mais próxima da sua ideia e use o contacto indicado. Não precisa de conhecer termos técnicos para nos explicar o que pretende." }
];

export default function PortalPage() {
  const [selected, setSelected] = useState("visitante");
  const journey = journeys.find((item) => item.id === selected) ?? journeys[0];

  return (
    <main className="portal-page">
      <header className="portal-top">
        <Link className="brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link>
        <div className="portal-top-actions"><Link className="portal-back" href="/mapa-feira">Planta 3D ↗</Link><Link className="portal-back" href="/visitar">Visitar ↗</Link><Link className="portal-back" href="/participar">Participar ↗</Link><Link className="portal-back" href="/novidades">Novidades ↗</Link><Link className="portal-back" href="/descobrir">Descobrir a feira ↗</Link><Link className="portal-back" href="/">← Página inicial</Link></div>
      </header>

      <section className="portal-shell portal-shell-new">
        <div className="portal-welcome">
          <span className="portal-eyebrow"><span className="portal-live-dot" /> UM PORTAL ABERTO A TODOS</span>
          <h1 className="portal-title">A Agriusseira<br/><em>também é sua.</em></h1>
          <p className="portal-lead">Não precisa de saber por onde começar. Diga-nos o que gostaria de fazer e mostramos-lhe o caminho.</p>
          <div className="portal-guide"><span>1</span> Escolha o que pretende <i /> <span>2</span> Veja os próximos passos <i /> <span>3</span> Entre em contacto</div>
        </div>

        <div className="portal-workspace">
          <div className="portal-choices">
            <div className="portal-section-heading"><div><span className="portal-eyebrow">COMO GOSTARIA DE PARTICIPAR?</span><h2>O que pretende fazer?</h2></div><span className="portal-choice-count">07 formas de participar</span></div>
            <div className="portal-choice-grid">
              {journeys.map((item) => (
                <button type="button" key={item.id} className={selected === item.id ? "portal-choice is-selected" : "portal-choice"} onClick={() => setSelected(item.id)} aria-pressed={selected === item.id}>
                  <span className="portal-choice-top"><span className="portal-choice-symbol">{item.symbol}</span><span className="portal-choice-number">{item.number}</span></span>
                  <strong>{item.title}</strong>
                  <span className="portal-choice-short">{item.short}</span>
                  <span className="portal-choice-select">{selected === item.id ? "Selecionado" : "Escolher"} <b>↗</b></span>
                </button>
              ))}
            </div>
          </div>

          <aside className="portal-detail" aria-live="polite">
            <div className="portal-detail-top"><span className="portal-eyebrow">O SEU CAMINHO <b>{journey.number}</b></span><span className="portal-detail-symbol">{journey.symbol}</span></div>
            <h2>{journey.heading}</h2>
            <p className="portal-detail-copy">{journey.description}</p>
            <div className="portal-steps-title">O QUE ACONTECE A SEGUIR</div>
            <ol className="portal-steps">{journey.steps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}</ol>
            <p className="portal-detail-note"><span>ℹ</span>{journey.note}</p>
            <Link className="portal-detail-action" href={journey.href}>{journey.action}<span>↗</span></Link>
          </aside>
        </div>

        <section className="portal-faq">
          <div><span className="portal-eyebrow">RESPOSTAS SIMPLES</span><h2>Tem dúvidas?</h2><p>Reunimos algumas respostas para ajudar. Se não encontrar o que procura, escolha uma das opções acima e fale connosco.</p></div>
          <div className="portal-faq-list">{questions.map((item, index) => <details key={item.q} className="portal-faq-item" open={index === 0}><summary>{item.q}<span>＋</span></summary><p>{item.a}</p></details>)}</div>
        </section>
      </section>

      <footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AGRIUSSEIRA<small>USSEIRA · ÓBIDOS</small></span></Link><span className="footer-tagline">O mundo da agricultura encontra-se aqui.</span><Link className="back-top" href="/patrocinar">QUERO APOIAR ↗</Link></footer>
    </main>
  );
}
