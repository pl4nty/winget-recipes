export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hotdogee',
		repo: 'toggle-audio',
	},
	urls: [
		'https://github.com/hotdogee/toggle-audio/releases/download/{github.rawTag}/toggle-audio-{version}-x64.msi',
	],
});
