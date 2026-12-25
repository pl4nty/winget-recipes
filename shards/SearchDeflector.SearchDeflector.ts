export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spikespaz',
		repo: 'search-deflector',
	},
	urls: [
		'https://github.com/spikespaz/search-deflector/releases/download/{github.rawTag}/SearchDeflector-Installer.exe',
	],
});
