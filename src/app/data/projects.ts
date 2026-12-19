export interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  /** Route of the project screen. */
  link: string;
}

/** The projects on the home page, in the order they appear. */
export const FEATURED_PROJECTS: Project[] = [
  {
    title: 'Controle de Estoque PK',
    description:
      'Sistema completo de gestão de estoque com dashboards em tempo real, controle de inventário e relatórios automatizados.',
    image: 'assets/images/CdePk.png',
    technologies: ['Java', 'JavaFX', 'PostgreSQL', 'SpringBoot', 'RestApi'],
    link: '/projetos/controle-estoque',
  },
  {
    title: 'Site Proauto Kimium',
    description:
      'Plataforma online para demonstração de produtos e serviços, integração com sistemas de gestão e automações de processos.',
    image: 'assets/images/SiteProauto/pk-home.jpg',
    technologies: ['Angular', 'Java', 'API REST', 'Spring Boot'],
    link: '/projetos/site-proauto',
  },
  {
    title: 'Khora Note',
    description: 'NotePad para envio de arquivos importantes criptografados.',
    image: 'assets/images/knLogin.png',
    technologies: ['C#', 'Windows Forms', 'SQLite'],
    link: '/projetos/khora-note',
  },
  {
    title: 'Kimium Connect',
    description:
      'Sistema de envio de emails automáticos para clientes e funcionários. Responsável por melhorar a comunicação e envio de informações importantes para clientes.',
    image: 'assets/images/KimiumConnect/kc1.png',
    technologies: ['Java', 'API REST', 'Spring Boot', 'JavaFx'],
    link: '/projetos/kimium-connect',
  },
  {
    title: 'Vt Manager',
    description:
      'Sistema de gestão de Vale Transporte. Automatizando o cálculo dos vales dos funcionários e impressão dos comprovantes.',
    image: 'assets/images/RedoManager/rm1.png',
    technologies: ['Java', 'JavaFX', 'JasperReports', 'SqLite'],
    link: '/projetos/vt-manager',
  },
  {
    title: 'Alternar BI',
    description: 'Sistema para alternar paginas no power bi',
    image: 'assets/images/Alternar BI/ab1.png',
    technologies: ['Java', 'JavaFX'],
    link: '/projetos/alternar-bi',
  },
];
