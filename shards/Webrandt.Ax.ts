export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grbrandt',
		repo: 'ax',
	},
	urls: [
		'https://github.com/grbrandt/ax/releases/download/{github.rawTag}/ax-{github.rawTag}-x64.zip',
		'https://github.com/grbrandt/ax/releases/download/{github.rawTag}/ax-{github.rawTag}-arm64.zip',
	],
});
