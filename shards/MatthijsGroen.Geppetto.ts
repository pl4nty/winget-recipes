export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'matthijsgroen',
		repo: 'geppetto',
	},
	urls: [
		'https://github.com/matthijsgroen/geppetto/releases/download/{github.rawTag}/Geppetto.Setup.{version}.exe',
	],
});
