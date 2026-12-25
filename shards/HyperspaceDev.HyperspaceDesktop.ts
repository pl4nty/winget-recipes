export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hyperspacedev',
		repo: 'hyperspace',
	},
	urls: [
		'https://github.com/hyperspacedev/hyperspace/releases/download/{github.rawTag}/Hyperspace.Desktop.Setup.{version}.exe',
	],
});
