export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chawyehsu',
		repo: 'nano-for-windows',
	},
	urls: [
		'https://github.com/chawyehsu/nano-for-windows/releases/download/{github.rawTag}/nano-{version}-win-64.zip',
		'https://github.com/chawyehsu/nano-for-windows/releases/download/{github.rawTag}/nano-{version}-win-arm64.zip',
	],
});
