export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rivafarabi',
		repo: 'deckboard',
	},
	urls: [
		'https://github.com/rivafarabi/deckboard/releases/download/v{version}/Deckboard-Setup-{version}.exe',
	],
});
