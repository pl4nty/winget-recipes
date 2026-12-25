export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'REVENGE977',
		repo: 'stremio-enhanced',
	},
	urls: [
		'https://github.com/REVENGE977/stremio-enhanced/releases/download/v{version}/Stremio.Enhanced.Setup.{version}.exe',
	],
});
