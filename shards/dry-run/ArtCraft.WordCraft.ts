export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'wordcraft',
	},
	urls: [
		'https://github.com/storytold/wordcraft/releases/download/v{version}/wordcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/wordcraft/releases/download/v{version}/wordcraft-{version}-windows-arm64.msi',
	],
});
