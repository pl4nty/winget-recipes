export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Trivia-Bot-Apps',
		repo: 'trivia-desktop',
	},
	urls: [
		'https://github.com/Trivia-Bot-Apps/trivia-desktop/releases/download/{github.rawTag}/Trivia-Setup-{version}.exe',
	],
});
