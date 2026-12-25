export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheOtterlord',
		repo: 'deckmaster',
	},
	urls: [
		'https://github.com/TheOtterlord/deckmaster/releases/download/{github.rawTag}/installer.exe',
	],
});
