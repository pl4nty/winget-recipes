export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nathancorvussolis',
		repo: 'corvusskk',
	},
	urls: [
		'https://github.com/nathancorvussolis/corvusskk/releases/download/{github.rawTag}/corvusskk-{version}.exe',
	],
});
