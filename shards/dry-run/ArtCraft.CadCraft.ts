export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'cadcraft',
	},
	urls: [
		'https://github.com/storytold/cadcraft/releases/download/v{version}/cadcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/cadcraft/releases/download/v{version}/cadcraft-{version}-windows-arm64.msi',
	],
});
