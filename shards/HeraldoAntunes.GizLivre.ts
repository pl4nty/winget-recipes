export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HeraldoAntunes',
		repo: 'giz-livre',
	},
	urls: [
		'https://github.com/HeraldoAntunes/giz-livre/releases/download/v{version}/Instalar-GizLivre-{version}.zip',
	],
});
