export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Porzeraklon',
		repo: 'blackjack',
	},
	urls: [
		'https://github.com/Porzeraklon/blackjack/releases/download/{github.rawTag}/BlackJackCLI-win-x64.zip',
	],
});
