import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Database, Github, GraduationCap, Linkedin, MapPin, MessageCircle, ShieldCheck, Smartphone, Layers3, Globe2, Workflow, Map, ScanEye, Flower2 } from 'lucide-react'
import { education, institutional, links, skills, tr, type Locale, type Localized } from '@/lib/content'
import ThemeControl from './theme-control'
import GameLab from './game-lab'

const icons = { code: Code2, mobile: Smartphone, brain: BrainCircuit, shield: ShieldCheck }
function External({href, children, className = ''}: {href: string; children: React.ReactNode; className?: string}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true"/></a>
}
function SectionHeading({title, text, locale, label}: {title: Localized; text?: Localized; label?: Localized; locale: Locale}) {
  return <div className="section-heading">{label && <p className="eyebrow">{tr(locale,label)}</p>}<h2>{tr(locale,title)}</h2>{text && <p>{tr(locale,text)}</p>}</div>
}
export default function Portfolio({locale}: {locale: Locale}) {
  const t = (pt: string, en: string) => locale === 'pt' ? pt : en
  const nav = [['#work', t('Projetos','Work')], ['#expertise', t('Expertise','Expertise')], ['#education', t('Formação','Education')], ['#lab', 'Lab']]
  const schema = {'@context':'https://schema.org','@type':'Person', name:'Carlos Henrique Alves', jobTitle:t('Analista de Sistemas','Systems Analyst'), url:'https://chalves.netlify.app/', image:'https://chalves.netlify.app/carlos-alves.webp', sameAs:[links.linkedin,links.github]}
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <a className="skip-link" href="#main">{t('Ir para o conteúdo','Skip to content')}</a>
    <header className="site-header">
      <div className="header-inner">
        <a href={locale === 'pt' ? '/' : '/en/'} className="brand" aria-label="Carlos Alves"><span className="wordmark">ca<span>.</span></span><span className="brand-name">Carlos Alves</span></a>
        <nav aria-label={t('Navegação principal','Main navigation')} className="nav">{nav.map(([href,label])=><a key={href} href={href}>{label}</a>)}<a className="mobile-contact" href="#contact">{t('Contato','Contact')}</a></nav>
        <div className="header-actions"><ThemeControl locale={locale}/><a className="language" href={locale === 'pt' ? '/en/' : '/'} lang={locale === 'pt' ? 'en' : 'pt-BR'} aria-label={t('English version','Versão em português')}><Globe2 size={16}/>{t('EN','PT')}</a><a href="#contact" className="button button-small">{t('Contato','Contact')} <ArrowUpRight size={15}/></a></div>
      </div>
    </header>
    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-name">Carlos Henrique Alves</p>
          <div className="hero-kicker">{t('Analista de sistemas · Engenharia de software','Systems analyst · Software engineering')}</div>
          <h1 id="hero-title">{t('Tecnologia que resolve','Technology that solves')} <em>{t('desafios reais.','real challenges.')}</em></h1>
          <p className="hero-description">{t('Desenvolvo e modernizo sistemas corporativos, aplicações mobile e produtos digitais. Conecto engenharia de software, dados, IA e segurança para transformar necessidades complexas em soluções robustas.', 'I develop and modernize enterprise systems, mobile apps and digital products. I bring software engineering, data, AI and security together to turn complex needs into robust solutions.')}</p>
          <div className="hero-actions"><a className="button" href="#work">{t('Explorar projetos','Explore projects')} <ArrowRight size={18}/></a><External className="button button-secondary" href={links.linkedin}><Linkedin size={18}/> LinkedIn</External></div>
          <div className="hero-meta"><MapPin size={16}/>{t('Rio de Janeiro, Brasil','Rio de Janeiro, Brazil')}<span className="meta-separator"/><a href={links.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame"><Image src="/carlos-alves.webp" alt={t('Retrato profissional de Carlos Henrique Alves','Professional portrait of Carlos Henrique Alves')} width={1254} height={1254} priority /></div>
          <div className="portrait-caption"><div><span>{t('Tecnologia aplicada','Applied technology')}</span><strong>{t('Do conceito à produção','From concept to production')}</strong></div><Workflow size={27}/></div>
        </div>
      </section>
      <div className="expertise-strip"><div className="shell strip-inner"><span><Layers3 size={20}/>{t('Sistemas corporativos','Enterprise systems')}</span><span><Smartphone size={20}/> Mobile</span><span><BrainCircuit size={20}/>{t('Inteligência artificial','Artificial intelligence')}</span><span><ShieldCheck size={20}/>{t('Segurança digital','Digital security')}</span></div></div>
      <section id="work" className="shell section">
        <SectionHeading locale={locale} label={['Portfólio','Portfolio']} title={['Projetos selecionados','Selected work']} text={['Produtos próprios, experiências institucionais e pesquisa aplicada.','Independent products, institutional experience and applied research.']}/>
        <div className="feature-project">
          <div className="feature-copy">
            <div className="feature-intro"><span className="project-type"><span/> {t('Produto independente','Independent product')}</span>
            <h3>Connect City</h3>
            <p className="feature-lead">{t('Uma visão integrada para cidades conectadas.','An integrated vision for connected cities.')}</p></div>
            <div className="feature-body"><p>{t('Produto autoral de alcance macro, concebido de forma independente para integrar gestão urbana, informação geográfica, chamados, aplicações web e mobile. Identidade e conceito próprios.', 'An original, independently conceived city-scale product integrating urban management, geospatial information, service requests, web and mobile applications. An independent concept and visual identity.')}</p>
            <div className="tags"><span>Smart Cities</span><span>GIS</span><span>Web & Mobile</span><span>Geofencing</span></div>
            <p className="fine-print">{t('Demonstração ilustrativa — nenhum dado operacional real.','Illustrative demonstration — no real operational data.')}</p>
            <details className="project-details"><summary>{t('Sobre o produto','About the product')}<ArrowDown size={15}/></summary><p>{t('O produto explora formas independentes de organizar informação geográfica e digitalizar fluxos urbanos em escala mais ampla. A demonstração pública será disponibilizada após revisão de segurança e HTTPS.', 'The product independently explores how to organize geospatial information and digitize urban workflows at a broader scale. A public demo will be made available after security and HTTPS review.')}</p></details></div>
          </div>
          <div className="project-art" role="img" aria-label={t('Representação conceitual de uma plataforma de mapas e gestão urbana','Conceptual representation of an urban management map platform')}>
            <div className="art-top"><span><span className="art-logo">C</span> Connect City</span><span className="art-demo">DEMO</span></div>
            <div className="art-content"><div className="art-sidebar"><span><Map size={15}/> {t('Mapa','Map')}</span><span><Layers3 size={15}/> {t('Chamados','Requests')}</span><span><MapPin size={15}/> {t('Áreas','Areas')}</span><span><Database size={15}/> {t('Dados','Data')}</span></div>
            <div className="map-art"><div className="map-road road-a"/><div className="map-road road-b"/><div className="map-road road-c"/><div className="map-water"/><div className="map-zone"/><span className="map-dot dot-a"/><span className="map-dot dot-b"/><span className="map-dot dot-c"/><span className="map-dot dot-d"/><div className="map-legend"><span/> {t('Dados simulados','Simulated data')}</div></div></div>
            <div className="art-bottom"><span><div className="tiny-square"/>{t('Gestão integrada','Integrated management')}</span><span><Smartphone size={16}/> Web + Mobile</span></div>
          </div>
        </div>
        <div className="work-grid">
          <article className="work-card mobile-card"><div className="work-visual flower-art" role="img" aria-label={t('Ilustração conceitual de aplicativo mobile','Conceptual mobile app illustration')}><div className="phone-demo"><div className="phone-slot"/><div className="phone-icon"><Flower2 size={33}/></div><strong>Flor de Maria</strong><span>{t('Apoio e proteção','Support & protection')}</span><div className="phone-line"/><div className="phone-line short"/></div><span className="visual-note">{t('Ilustração','Illustration')}</span></div><div className="work-card-copy"><span className="project-type"><span/> {t('Mobile institucional','Institutional mobile')}</span><h3>Flor de Maria</h3><p>{t('Tecnologia mobile voltada ao apoio a iniciativas de proteção e atendimento à mulher.','Mobile technology supporting initiatives for women’s protection and assistance.')}</p><External href={links.flor} className="text-link">Google Play</External></div></article>
          <article className="work-card"><div className="work-visual vision-art" role="img" aria-label={t('Visual conceitual de detecção de objetos, com dados simulados','Conceptual object-detection illustration with simulated data')}><div className="vision-grid"/><div className="vision-frame vehicle"><span>vehicle</span><div className="car-shape"/></div><div className="vision-frame person"><span>person</span><div className="person-shape"/></div><span className="vision-caption"><ScanEye size={18}/> OBJECT DETECTION · DEMO</span></div><div className="work-card-copy"><span className="project-type"><span/> {t('Pesquisa aplicada','Applied research')}</span><h3>{t('IA & Visão Computacional','AI & Computer Vision')}</h3><p>{t('Detecção de veículos e pessoas, processamento de imagens e análise de vídeo, incluindo experiência anterior com o Sentinela. Foco em privacidade.','Vehicle and person detection, image processing and video analysis, including prior experience with Sentinela. Privacy-focused experimentation.')}</p><a href="#expertise" className="text-link">{t('Conhecer expertise','Explore expertise')}<ArrowRight size={16}/></a></div></article>
          <article className="work-card"><div className="work-visual resume-art" role="img" aria-label={t('Ilustração de currículo','Resume illustration')}><div className="resume-sheet"><div className="resume-header"/><div className="resume-line"/><div className="resume-line"/><div className="resume-line half"/><div className="resume-divider"/><div className="resume-line"/><div className="resume-line"/><div className="resume-line half"/></div><span className="visual-note">{t('Ilustração','Illustration')}</span></div><div className="work-card-copy"><span className="project-type"><span/> Micro-SaaS</span><h3>Currículo Certo</h3><p>{t('Produto digital voltado à criação de currículos e à experiência do usuário final.','Digital product for resume creation and the end-user experience.')}</p><External className="text-link" href={links.curriculo}>{t('Conhecer produto','Explore product')}</External></div></article>
        </div>
        <div className="institutional-head"><div><p className="eyebrow">GovTech</p><h3>{t('Experiência institucional','Institutional experience')}</h3></div><p>{t('Contribuições profissionais no setor público. Informações em nível geral, sem exposição de código, dados ou operações restritas.','Professional contributions in the public sector. High-level information only, no restricted code, data or operations.')}</p></div>
        <div className="institutional-grid">{institutional.map(p=><article className="institutional-card" key={p.name}><span className="institutional-type">{tr(locale,p.type)}</span><h4>{p.name}</h4><p>{tr(locale,p.description)}</p>{'link' in p && <External className="text-link" href={p.link}>{tr(locale,p.cta)}</External>}</article>)}</div>
      </section>
      <section id="expertise" className="section expertise-section"><div className="shell">
        <SectionHeading locale={locale} label={['Competências','Expertise']} title={['Uma stack multidisciplinar.','A multidisciplinary stack.']} text={['Profundidade técnica aliada à visão de produto, dados e operação.','Technical depth paired with a product, data and operations mindset.']}/>
        <div className="skills-grid">{skills.map(s=> { const Icon = icons[s.icon]; return <article className="skill-card" key={s.icon}><span className="skill-icon"><Icon size={24}/></span><h3>{tr(locale,s.title)}</h3><p>{tr(locale,s.desc)}</p><div className="tags">{s.tech.map(x=><span key={x}>{x}</span>)}</div></article>})}</div>
      </div></section>
      <section id="education" className="shell section education-section">
        <div><SectionHeading locale={locale} label={['Trajetória acadêmica','Academic background']} title={['Formação que conecta tecnologia e estratégia.','Education connecting technology and strategy.']} text={['Especializações em aplicações, inteligência de dados e segurança digital.','Graduate studies in applications, data intelligence and digital security.']}/><div className="education-emblem"><GraduationCap size={30}/><span>UFBA</span><p>{t('Especialização em curso','Graduate specialization in progress')}</p></div></div>
        <div className="education-list">{education.map(e=><article key={e.title[0]}><span className="timeline-dot"/><div><span className={e.ongoing ? 'education-status active' : 'education-status'}>{e.ongoing ? t('Em andamento','In progress') : t('Concluída','Completed')}</span><h3>{tr(locale,e.title)}</h3><p>{tr(locale,e.detail)}</p></div></article>)}</div>
      </section>
      <section id="lab" className="lab-section section"><div className="shell">
        <SectionHeading locale={locale} label={['Playground interativo','Interactive playground']} title={['Developer Lab','Developer Lab']} text={['Dois desafios originais para experimentar lógica e memória. Jogue diretamente aqui.','Two original challenges to explore logic and memory. Play directly here.']}/>
        <GameLab locale={locale}/>
      </div></section>
      <section id="contact" className="shell section contact-section"><div className="contact-panel"><div><p className="eyebrow">{t('Contato profissional','Professional contact')}</p><h2>{t('Vamos conversar sobre tecnologia.','Let’s talk about technology.')}</h2><p>{t('Conecte-se comigo para trocar ideias sobre engenharia, produtos digitais e inovação.','Connect with me to exchange ideas about engineering, digital products and innovation.')}</p></div><div className="contact-actions"><External href={links.linkedin} className="button"><Linkedin size={19}/>LinkedIn</External><External href={links.whatsapp} className="button button-secondary"><MessageCircle size={19}/>WhatsApp</External><External href={links.github} className="button button-secondary"><Github size={19}/>GitHub</External></div></div></section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><a className="brand" href="#main"><span className="wordmark">ca<span>.</span></span><span>Carlos Alves</span></a><p>{t('Portfólio pessoal. As referências institucionais descrevem contribuições profissionais e não representam manifestação oficial de órgãos públicos. A titularidade e a confidencialidade dos projetos são respeitadas.','Personal portfolio. Institutional references describe professional contributions and do not represent official statements by public bodies. Project ownership and confidentiality are respected.')}</p><span>© {new Date().getFullYear()}</span></div></footer>
  </>
}
