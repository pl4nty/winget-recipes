export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VoidenHQ',
		repo: 'voiden',
	},
	urls: [
		'https://github.com/VoidenHQ/voiden/releases/download/v{version}/Voiden.Setup.{version}.exe',
	],
});
