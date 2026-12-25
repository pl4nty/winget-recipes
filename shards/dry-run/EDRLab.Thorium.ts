export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'edrlab',
		repo: 'thorium-reader',
	},
	urls: [
		'https://github.com/edrlab/thorium-reader/releases/download/v{version}/Thorium-{version}-x64.exe',
		'https://github.com/edrlab/thorium-reader/releases/download/v{version}/Thorium-{version}-arm64.exe',
	],
});
