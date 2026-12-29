export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'misutesu-desu',
		repo: 'swift-explorer',
	},
	urls: [
		'https://github.com/misutesu-desu/swift-explorer/releases/download/v{version}/SwiftExplorer.exe',
	],
});
