# Agriusseira 2027

Website and digital home of **Agriusseira 2027**, a proposed regional agricultural fair in Usseira, Óbidos, Portugal.

> O mundo da agricultura encontra-se aqui.

## Project status

Initial website foundation. The association, land availability and organizing team have been confirmed by the project owner. Event dates, site dimensions, legal authorizations, exhibitors, sponsors, programme and official contact details are still to be confirmed.

This repository must distinguish confirmed information from proposals. Do not publish unverified dates, partners, contacts, prices or programme details as facts.

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- CSS Modules-free global styling with responsive CSS
- Ready for Vercel deployment

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

No environment variables are required for the initial landing page.

The contact form is currently a front-end interaction only. Before production, connect it to a secure API route and an email/CRM provider, add server-side validation, spam protection and privacy information.

## Platform direction

The product is evolving from a promotional website into a shared event portal for visitors, exhibitors, sponsors, partners and the organizing team.

### Public journeys
- Experimental interactive fair map at `/mapa-feira`: CSS isometric 3D-style site plan with selectable stands and thematic zones, search, availability counters, available/reserved/occupied filters, exhibitor details, dimensions, illustrative prices, zoom controls and a top-down view. All inventory, prices, exhibitors and layout are fictional placeholders; no booking or data collection is active.
- Visitor guide at `/visitar`, with practical-information placeholders and a plain-language FAQ. Dates, entry conditions, parking, exact access and accessibility details remain explicitly unconfirmed until validated by the organization.
- Dedicated participation hub at `/participar`, presenting five plain-language ways to get involved: exhibit, produce, sponsor, propose an activity or help the team. It clearly states that dates and conditions are not yet announced and that current forms are demonstrative only.
- Main event presentation and discovery.
- Interactive discovery guide at `/descobrir`, with searchable and filterable proposed thematic areas. All areas are clearly labelled as concepts under development.
- Public progress journal at `/novidades`, separating confirmed foundations (association, available land and organizing team) from items still being prepared (dates, programme and participant onboarding). Filter controls are client-side only.
- Guided portal at `/portal`: seven plain-language participation paths (visitor, exhibitor, sponsor, producer, activity idea, partner and organizing team), with contextual next steps and a simple FAQ. Selection is interactive and keyboard-accessible.
- Dedicated sponsor conversion journey at `/patrocinar`: value proposition, partnership benefits, indicative sponsorship levels without invented prices, conversion steps and an expression-of-interest form.
- Portal entry point at `/portal`, segmenting visitors, exhibitors, sponsors, partners and organizers.
- Future public modules: programme, exhibitors, partners, visitor information, map, news and FAQs.

### Sponsor funnel
1. Awareness: explain the fair's purpose and regional ambition.
2. Consideration: communicate audience value, visibility opportunities and relationship benefits without claiming unverified reach.
3. Selection: present partnership levels as discussion frameworks, not confirmed price lists.
4. Conversion: collect company, contact, objectives and preferred partnership level.
5. Qualification: organizing team reviews fit, needs and available inventory.
6. Proposal: prepare a tailored offer and negotiate deliverables.
7. Closing: confirm terms in writing and record the partnership.
8. Activation: collect brand assets, approve placements and track agreed deliverables.

The current sponsor form is a front-end prototype only. It does not transmit or store personal data. Do not treat a visual success state as a real submission.

### Platform modules planned
- Public website and visitor information.
- Exhibitor and sponsor applications.
- Activity proposals and programme management.
- Private organizer workspace for applications, exhibitors, partnerships, tasks, site zones, documents, finances and content.
- Role-based access and audit trail, to be implemented with a real backend before handling personal or financial data.

## Website structure

- Hero and event positioning
- About the fair
- Proposed thematic areas
- Participation paths for exhibitors, sponsors and activity proposals
- Contact section
- Responsive navigation and footer

## Editorial and visual direction

The visual identity should feel contemporary, confident and rooted in the agricultural territory: editorial typography, generous spacing, warm off-white surfaces, deep forest green, restrained citrus accents and strong photographic imagery. Avoid generic corporate layouts and cluttered festival aesthetics. The experience must work equally well on desktop and mobile.

## Before launch

- [ ] Confirm event dates and duration.
- [ ] Confirm the exact venue, land area, ownership/permission and access conditions.
- [ ] Validate the site plan, visitor capacity, parking and emergency access.
- [ ] Confirm association legal name, NIPC and official contact details.
- [ ] Confirm permits and requirements with Município de Óbidos and all competent authorities.
- [ ] Validate requirements for food, livestock, demonstrations, sound, safety and temporary structures as applicable.
- [ ] Confirm exhibitors, sponsors, institutional partners and programme.
- [ ] Replace illustrative photography with owned or properly licensed images.
- [ ] Connect the contact form to a production backend.
- [ ] Add privacy policy, cookie policy and GDPR-compliant consent where applicable.
- [ ] Configure domain, analytics (with appropriate consent) and production monitoring.
- [ ] Test accessibility, performance, SEO metadata and all responsive breakpoints.

## Important

The thematic areas and copy currently shown on the website are positioning concepts, not a confirmed event programme. All operational decisions remain subject to the organizing association's approval and the required authorizations.


### Usability direction
- Use plain European Portuguese, short sentences and familiar labels; avoid unexplained technical terms.
- Let people choose their goal before showing detailed information.
- Clearly distinguish confirmed facts from proposals and unavailable features.
- Interactive portal selection and FAQ are client-side only; no personal data is submitted or stored.


### Interactive map prototype — latest iteration
- Added searchable stand inventory and live counters for available, reserved and occupied example spaces.
- Added zoom in/out/reset controls and selectable thematic areas for machinery, gastronomy and activities.
- Zone descriptions and all stand data remain illustrative. No real availability, booking, payment or data storage is connected.


### Immersive fair map — motion pass
- Added an optional ambient camera drift in the isometric view, subtle moving light, atmospheric particles and soft animated shadows.
- Added gentle movement to the tractor display, activity and food zones, stand selection and road markings.
- Added a one-tap motion toggle and respected the operating system's reduced-motion preference.
- This remains a lightweight CSS/isometric prototype, not a surveyed or physically accurate 3D model. A true WebGL/Three.js scene can follow once the real site dimensions and layout are available.


### Real-time 3D map prototype
- Added a dedicated Three.js scene with perspective camera, lighting, fog, shadows, terrain, roads, trees, exhibition stands, activity/food areas and simplified tractor models.
- Added pointer orbit controls, wheel zoom, selectable stands and selectable thematic zones.
- Kept the CSS isometric/top-down views as lightweight alternatives.
- This remains a conceptual model: all geometry and stand data are illustrative and must be replaced with a measured site plan before operational use.


### Expanded 3D fair experience
- Expanded the Three.js fair scene with a moving crowd of low-poly visitors, animated walking limbs, additional agricultural machinery and animated tractor movement.
- Added a first-person walking mode with pointer-lock mouse look, WASD/arrow-key movement, sprint with Shift, and ESC to release the mouse.
- Simplified overview navigation: drag to orbit, scroll to zoom, and direct click to inspect a stand or thematic area.
- Added fullscreen mode for the interactive map, with a responsive layout that keeps the scene and key controls accessible.
- The 3D scene remains an illustrative concept. People, vehicle movement, machinery, stands and circulation routes are visual demonstrations, not a confirmed event layout or operational simulation.


### Ajustes da experiência imersiva (dezembro de 2026)
- Corrigida a direção horizontal do rato no modo de primeira pessoa: mover o rato para a direita faz agora a câmara olhar para a direita.
- Reposicionadas as pernas e adicionados sapatos aos visitantes 3D para assentar visualmente no terreno, eliminando o efeito de levitação.
- Adicionados pequenos elementos de escala humana ao recinto: iluminação, bancos e bandeirolas.
- Incluído um movimento vertical muito subtil da câmara durante a caminhada para reforçar a sensação de deslocação.
- Estes elementos continuam a ser ilustrativos; a disposição do recinto não representa uma planta técnica validada.


### Atmosfera e detalhe visual do recinto
- Substituída a superfície lisa do terreno por uma textura procedural de relva, com variação subtil de cor e pequenos tufos nas margens.
- Melhorados os stands com coberturas de lona, testeira frontal, balcões e caixas de exposição para lhes dar escala e aspeto de feira.
- Ajustada a altura dos visitantes para aproximar os pés do nível do terreno e alinhada a orientação dos modelos com o sentido de marcha.
- Reduzida a intensidade das luzes decorativas para uma iluminação mais natural.
- Texturas e elementos são gerados localmente na cena; continuam a ser representações ilustrativas e não correspondem à implantação real do recinto.


### Céu e ambiente dinâmico — dezembro de 2026
- Criado um céu atmosférico com gradiente de horizonte, disco solar e brilho suave.
- Adicionadas nuvens volumétricas que atravessam lentamente o céu, com movimento contínuo e discreto.
- Ajustada suavemente a intensidade da luz solar e da luz de preenchimento para evitar uma iluminação completamente estática.
- A atmosfera é uma simulação visual diurna; não representa meteorologia real nem previsão do tempo.


### Movimento ambiental avançado — dezembro de 2026
- Adicionado vento subtil às copas das árvores e às bandeirolas.
- As nuvens projetam sombras suaves que se deslocam sobre o terreno.
- Criado um efeito discreto de poeira junto à exposição de maquinaria, com partículas reutilizadas para limitar o custo de renderização.
- Estes efeitos são puramente atmosféricos e não simulam condições meteorológicas reais.


### Mobile and interaction polish — December 2026
- Added a touch joystick for first-person movement on phones and tablets; dragging on the right side of the scene adjusts the camera view.
- Reduced rendering pixel ratio and disabled real-time shadows on small screens to improve battery use and frame rate.
- Improved mobile control sizing and fullscreen layout spacing.
- Made stand and zone selections toggle off when tapped again, with a clear empty-selection state.
- Manual interaction pauses ambient map rotation so the scene does not keep moving while someone is trying to inspect it.
