export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pulsardev',
		repo: 'netsix',
	},
	urls: [
		'https://github.com/pulsardev/netsix/releases/download/{github.rawTag}/Netsix-Setup-{version}.exe',
	],
});
