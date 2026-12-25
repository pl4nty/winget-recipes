export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://downloadirpf.receita.fazenda.gov.br/irpf/2023/irpf/update/latest.xml',
		path: 'information.0.pkgver.0',
	},
	urls: [
		'https://downloadirpf.receita.fazenda.gov.br/irpf/2023/irpf/arquivos/IRPF2023Win64v{version}.exe',
	],
});
