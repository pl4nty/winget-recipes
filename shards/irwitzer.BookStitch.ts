export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'irwitzer',
		repo: 'BookStitch',
	},
	urls: [
		'https://github.com/irwitzer/BookStitch/releases/download/{github.rawTag}/BookStitch-Setup-{version}.exe',
	],
});
