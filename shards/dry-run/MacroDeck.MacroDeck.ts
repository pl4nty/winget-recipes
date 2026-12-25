export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Macro-Deck-App',
		repo: 'Macro-Deck',
	},
	urls: [
		'https://github.com/Macro-Deck-App/Macro-Deck/releases/download/v{version}/Macro.Deck_{version}_x64-setup.exe',
	],
});
