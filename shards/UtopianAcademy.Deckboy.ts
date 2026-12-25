export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Utopian-Academy',
		repo: 'Deckboy',
	},
	urls: [
		'https://github.com/Utopian-Academy/Deckboy/releases/download/v{version}/Deckboy-{version}-windows-x64-setup.exe',
	],
});
