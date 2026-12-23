export type Locale = 'pt' | 'en'
export type Localized = readonly [string, string]
export const tr = (locale: Locale, values: Localized) => values[locale === 'pt' ? 0 : 1]
export const links = {
  github: 'https://github.com/AlvesBlock',
  linkedin: 'https://www.linkedin.com/in/carlos-alves-5548b81b7',
  whatsapp: 'https://wa.me/5521988653270',
  flor: 'https://play.google.com/store/apps/details?id=rio.gm.flor_de_maria&hl=pt_BR',
  connect: 'https://connect-city.io/mapa',
  curriculo: 'https://curriculo-certo.netlify.app/',
  prefeitura: 'https://prefeitura.rio/ordem-publica/guarda-municipal-recebe-novos-smartphones-para-acoes-de-fiscalizacao/',
} as const
export const skills = [
  { icon: 'code', title: ['Engenharia de software', 'Software engineering'], desc: ['Arquitetura, modernização, APIs e serviços distribuídos.', 'Architecture, modernization, APIs and distributed services.'], tech: ['Laravel', 'PHP', 'Python', 'Go', 'Rust', 'REST', 'WebSockets'] },
  { icon: 'mobile', title: ['Web & mobile', 'Web & mobile'], desc: ['Experiências digitais integradas e aplicações multiplataforma.', 'Integrated digital experiences and cross-platform applications.'], tech: ['Flutter', 'Dart', 'Angular', 'Vue.js', 'React', 'Next.js', 'TypeScript'] },
  { icon: 'brain', title: ['Inteligência artificial & dados', 'AI & data'], desc: ['Visão computacional, detecção de objetos, analytics e inteligência de negócios.', 'Computer vision, object detection, analytics and business intelligence.'], tech: ['Computer Vision', 'Data Warehouse', 'BI', 'SQL Server', 'PostgreSQL', 'MySQL', 'Redis'] },
  { icon: 'shield', title: ['Cloud, segurança & qualidade', 'Cloud, security & quality'], desc: ['Infraestrutura, engenharia de qualidade e proteção de dados desde o design.', 'Infrastructure, quality engineering and privacy by design.'], tech: ['Google Cloud', 'Docker', 'CI/CD', 'API-first', 'Harness Engineering', 'Cybersecurity'] },
] as const
export const institutional = [
  { name: 'Flor de Maria', type: ['Mobile · Impacto social', 'Mobile · Social impact'], description: ['Aplicação de apoio a iniciativas de proteção e atendimento à mulher.', 'Mobile application supporting initiatives for women’s protection and assistance.'], link: links.flor, cta: ['Google Play', 'Google Play'] },
  { name: 'SISAE / Ronda Escolar', type: ['Web & Mobile · GovTech', 'Web & Mobile · GovTech'], description: ['Soluções de apoio à segurança escolar e à integração de processos de campo.', 'Solutions supporting school safety and field process integration.'] },
  { name: 'GM Mobile 2.0 & Mapa Operacional', type: ['Mobile · GIS', 'Mobile · GIS'], description: ['Participação em soluções corporativas de mobilidade e geolocalização.', 'Contributions to enterprise mobility and geolocation solutions.'], link: links.prefeitura, cta: ['Publicação oficial', 'Official publication'] },
  { name: 'GMTalking', type: ['Mobile · Institucional', 'Mobile · Institutional'], description: ['Experiência em desenvolvimento de aplicações mobile no contexto institucional.', 'Mobile application development experience in an institutional context.'] },
  { name: 'SISCOTA 2.0', type: ['Engenharia · Em evolução', 'Engineering · In progress'], description: ['Modernização de sistemas legados, engenharia reversa e arquitetura API-first.', 'Legacy modernization, reverse engineering and API-first architecture.'] },
  { name: 'SIMP', type: ['Sistemas corporativos', 'Enterprise systems'], description: ['Experiência em desenvolvimento e evolução de sistemas corporativos.', 'Experience developing and evolving enterprise systems.'] },
] as const
export const education = [
  { title: ['Direitos Digitais e Segurança Cibernética', 'Digital Rights and Cybersecurity'], detail: ['Pós-graduação • Universidade Federal da Bahia (UFBA)', 'Graduate specialization • Federal University of Bahia (UFBA)'], ongoing: true },
  { title: ['Data Warehouse e Business Intelligence', 'Data Warehouse and Business Intelligence'], detail: ['Pós-graduação', 'Graduate specialization'], ongoing: false },
  { title: ['Desenvolvimento Mobile', 'Mobile Development'], detail: ['Pós-graduação', 'Graduate specialization'], ongoing: false },
  { title: ['Análise de Sistemas', 'Systems Analysis'], detail: ['Formação superior', 'Higher education'], ongoing: false },
] as const
