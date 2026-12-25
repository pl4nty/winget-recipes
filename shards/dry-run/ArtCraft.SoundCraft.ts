export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'soundcraft',
	},
	urls: [
		'https://github.com/storytold/soundcraft/releases/download/v{version}/soundcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/soundcraft/releases/download/v{version}/soundcraft-{version}-windows-arm64.msi',
	],
});
