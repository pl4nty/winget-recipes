export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'effectcraft',
	},
	urls: [
		'https://github.com/storytold/effectcraft/releases/download/v{version}/effectcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/effectcraft/releases/download/v{version}/effectcraft-{version}-windows-arm64.msi',
	],
});
