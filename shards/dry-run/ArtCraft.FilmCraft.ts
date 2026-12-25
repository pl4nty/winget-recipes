export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'filmcraft',
	},
	urls: [
		'https://github.com/storytold/filmcraft/releases/download/v{version}/filmcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/filmcraft/releases/download/v{version}/filmcraft-{version}-windows-arm64.msi',
	],
});
