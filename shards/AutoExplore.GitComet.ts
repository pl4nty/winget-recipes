export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Auto-Explore',
		repo: 'GitComet',
	},
	urls: [
		'https://github.com/Auto-Explore/GitComet/releases/download/v{version}/gitcomet-v{version}-windows-x86_64.msi',
		'https://github.com/Auto-Explore/GitComet/releases/download/v{version}/gitcomet-v{version}-windows-arm64.msi',
	],
});
