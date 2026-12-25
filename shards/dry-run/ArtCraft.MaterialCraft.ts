export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'materialcraft',
	},
	urls: [
		'https://github.com/storytold/materialcraft/releases/download/v{version}/materialcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/materialcraft/releases/download/v{version}/materialcraft-{version}-windows-arm64.msi',
	],
});
