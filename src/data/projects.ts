export type ProjectType = 'App' | 'Game' | 'Tool';
export type ProjectStatus = 'Concept' | 'Prototype' | 'In Development' | 'Released';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  longDescription?: string;
  tags: string[];
  links: {
    primary?: string;
    secondary?: string;
    github?: string;
    download?: string;
    demo?: string;
  };
  featured: boolean;
  image?: string;
  accent?: string;
  techStack?: string[];
}

export const projects: Project[] = [
  {
    id: 'vplayer',
    name: 'Vplayer',
    type: 'App',
    category: 'Desktop',
    status: 'In Development',
    shortDescription: 'A native music player and media library app.',
    longDescription: 'Focuses on local music, library management, metadata, finding missing albums, and features a clean UI.',
    tags: ['Music', 'Media', 'Desktop'],
    links: {
      primary: '#',
      github: '#'
    },
    image: '/images/vplayer.png',
    featured: true,
  },
  {
    id: 'vcloudrunner',
    name: 'Vcloudrunner',
    type: 'Tool',
    category: 'Web',
    status: 'Concept',
    shortDescription: 'A cloud deployment and devops-related tool.',
    longDescription: 'Manages projects, runners, deployments, and infrastructure workflows.',
    tags: ['DevOps', 'Cloud', 'Infrastructure'],
    links: {
      primary: '#',
      github: '#'
    },
    image: '/images/vcloudrunner.png',
    featured: false,
  },
  {
    id: 'vmenu',
    name: 'Vmenu',
    type: 'App',
    category: 'Desktop',
    status: 'Prototype',
    shortDescription: 'A modern Windows launcher and start menu replacement.',
    longDescription: 'Designed for fast access, seamless desktop integration, and boosting productivity.',
    tags: ['Launcher', 'Productivity', 'Windows'],
    links: {
      primary: '#',
      github: '#'
    },
    featured: false,
  },
  {
    id: 'vvoice',
    name: 'Vvoice',
    type: 'App',
    category: 'Desktop',
    status: 'Concept',
    shortDescription: 'A voice and communication app experiment.',
    longDescription: 'Focuses on VoIP, channels, desktop client features, and a future WebRTC direction.',
    tags: ['VoIP', 'Communication', 'WebRTC'],
    links: {
      primary: '#',
      github: '#'
    },
    featured: false,
  },
  {
    id: 'everlasting-oblivion',
    name: 'Everlasting Oblivion',
    type: 'Game',
    category: 'Game',
    status: 'In Development',
    shortDescription: 'Dark fantasy roguelite and dungeon crawler.',
    longDescription: 'A Binding of Isaac-inspired project with a grimdark, hellish tone. Action-focused and upgrade-driven.',
    tags: ['Roguelite', 'Action', 'Dark Fantasy'],
    links: {
      primary: '#',
      demo: '#'
    },
    image: '/images/everlasting-oblivion.png',
    featured: true,
    accent: '#8a0303'
  }
];

export const getApps = () => projects.filter(p => p.type === 'App' || p.type === 'Tool');
export const getGames = () => projects.filter(p => p.type === 'Game');
export const getFeatured = () => projects.filter(p => p.featured);
