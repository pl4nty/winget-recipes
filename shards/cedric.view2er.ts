export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ce-dric',
		repo: 'pruebas-de-validacion',
	},
	urls: [
		'https://github.com/ce-dric/pruebas-de-validacion/releases/download/{github.rawTag}/installer.exe',
	],
});
