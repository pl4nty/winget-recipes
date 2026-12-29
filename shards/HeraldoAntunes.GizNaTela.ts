export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HeraldoAntunes',
		repo: 'giz-na-tela',
	},
	urls: [
		'https://github.com/HeraldoAntunes/giz-na-tela/releases/download/v{version}/Instalar-GizNaTela-{version}.zip',
	],
});
