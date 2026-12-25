export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Onion-Alien',
		repo: 'onion-board',
	},
	urls: [
		'https://github.com/Onion-Alien/onion-board/releases/download/v{version}/OnionBoardSetup.exe',
	],
});
