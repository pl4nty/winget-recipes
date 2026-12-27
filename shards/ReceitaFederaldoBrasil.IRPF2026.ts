export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/download/pgd/dirpf',
		regex: /\/irpf\/2026\/irpf\/arquivos\/IRPF2026Win64v(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026Win64v{version}.exe',
	],
});
