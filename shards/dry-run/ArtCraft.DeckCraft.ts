export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'deckcraft',
	},
	urls: [
		'https://github.com/storytold/deckcraft/releases/download/v{version}/deckcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/deckcraft/releases/download/v{version}/deckcraft-{version}-windows-arm64.msi',
	],
});
