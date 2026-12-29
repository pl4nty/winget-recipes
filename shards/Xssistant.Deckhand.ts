export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AuZzii-Xssistant',
		repo: 'Deckhand',
	},
	urls: [
		'https://github.com/AuZzii-Xssistant/Deckhand/releases/download/v{version}/Deckhand.exe',
	],
});
