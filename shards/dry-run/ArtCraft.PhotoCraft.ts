export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'photocraft',
	},
	urls: [
		'https://github.com/storytold/photocraft/releases/download/v{version}/photocraft-{version}-windows-x64.msi',
		'https://github.com/storytold/photocraft/releases/download/v{version}/photocraft-{version}-windows-arm64.msi',
	],
});
