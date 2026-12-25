export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'vectorcraft',
	},
	urls: [
		'https://github.com/storytold/vectorcraft/releases/download/v{version}/vectorcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/vectorcraft/releases/download/v{version}/vectorcraft-{version}-windows-arm64.msi',
	],
});
