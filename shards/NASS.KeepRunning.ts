export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'KeepRunning',
	},
	urls: [
		'https://github.com/manfred-mueller/KeepRunning/releases/download/{github.rawTag}/KeepRunning-Setup-{version}.exe',
	],
});
