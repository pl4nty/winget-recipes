export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'gridcraft',
	},
	urls: [
		'https://github.com/storytold/gridcraft/releases/download/v{version}/gridcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/gridcraft/releases/download/v{version}/gridcraft-{version}-windows-arm64.msi',
	],
});
