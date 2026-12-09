export type ProjectCategory = 'Institucional' | 'Sistemas' | 'Produto & Web'

export interface Project {
	title: string
	description: string
	tags: string[]
	category: ProjectCategory
	year: string
	href: string
	img?: string
	featured?: boolean
}

export function useProjects() {
	const projects: Project[] = [
		{
			title: 'Escola do CBPF 2025',
			description: 'Portal de inscrições e gestão de eventos para a Escola do Centro Brasileiro de Pesquisas Físicas.',
			tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind', 'Nginx'],
			category: 'Institucional',
			year: '2025',
			href: 'https://escola.cbpf.br/',
			img: 'escola2025.png',
			featured: true,
		},
		{
			title: 'Rubin Transients 2025',
			description: 'Dashboard para visualização de dados astronômicos em tempo real do observatório Vera C. Rubin.',
			tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind', 'Nginx'],
			category: 'Sistemas',
			year: '2025',
			href: 'https://cbpf.br/rubin_transients2025/',
			img: 'astronomy.png',
			featured: true,
		},
		{
			title: 'Wagner Calazans',
			description: 'Portfólio interativo de Wagner Calazans, Administrador de Sistemas Linux Sênior.',
			tags: ['Portfólio', 'Linux', 'Web'],
			category: 'Produto & Web',
			year: '2025',
			href: 'https://www.wagnercalazans.com/',
			img: 'wagner.png',
			featured: true,
		},
		{
			title: 'EAFExp 2025',
			description: 'Versão atualizada do sistema de gestão do evento anual com recursos de submissão e networking.',
			tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind'],
			category: 'Institucional',
			year: '2025',
			href: 'https://eafexp.cbpf.br/2025/',
			img: 'eafexp2025.png',
		},
		{
			title: 'Convite 75 anos',
			description: 'Landing page comemorativa com animações interativas para o aniversário de 75 anos do CBPF.',
			tags: ['Vue.js', 'TypeScript', 'Tailwind', 'Nginx'],
			category: 'Institucional',
			year: '2024',
			href: 'https://cbpf.br/convite75/',
			img: 'convite100anos.png',
		},
		{
			title: 'EAFExp 2024',
			description: 'Sistema de submissão de trabalhos e gerenciamento de participantes para o evento científico.',
			tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind'],
			category: 'Institucional',
			year: '2024',
			href: 'https://eafexp.cbpf.br/2024/',
			img: 'eafexp2024.png',
		},
		{
			title: 'Treinamento Nuxt 4',
			description: 'Plataforma de ensino do framework Nuxt 4 com documentação interativa e exemplos práticos.',
			tags: ['Nuxt 4', 'Vue.js', 'TypeScript', 'Tailwind'],
			category: 'Produto & Web',
			year: '2025',
			href: 'https://treinamento-nuxt4.vercel.app/',
		},
		{
			title: 'APF',
			description: 'Sistema de gestão administrativa para controle de processos e fluxos de trabalho internos.',
			tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind'],
			category: 'Sistemas',
			year: '2025',
			href: 'https://apf-khaki.vercel.app/',
		},
		{
			title: '4Vibes',
			description: 'Aplicação de streaming de música e descoberta de artistas independentes com interface imersiva.',
			tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind'],
			category: 'Produto & Web',
			year: '2025',
			href: 'https://4vibes.vercel.app/',
		},
		{
			title: 'Site NTL',
			description: 'Website institucional para a empresa NTL, focado em performance e SEO técnico.',
			tags: ['Vue.js', 'TypeScript', 'Tailwind', 'SEO'],
			category: 'Institucional',
			year: '2024',
			href: 'https://site-ntl.vercel.app/',
		},
	]

	const featuredProjects = projects.filter(p => p.featured)

	return {
		projects,
		featuredProjects,
	}
}
