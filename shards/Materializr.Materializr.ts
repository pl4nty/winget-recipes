export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'materializr-cad',
		repo: 'materializr',
	},
	urls: [
		'https://github.com/materializr-cad/materializr/releases/download/{github.rawTag}/Materializr-Setup.exe',
	],
});
