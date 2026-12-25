export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'designcraft',
	},
	urls: [
		'https://github.com/storytold/designcraft/releases/download/v{version}/designcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/designcraft/releases/download/v{version}/designcraft-{version}-windows-arm64.msi',
	],
});
