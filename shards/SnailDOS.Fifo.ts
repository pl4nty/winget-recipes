export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snaildos',
		repo: 'Fifo-Browser',
	},
	urls: [
		'https://github.com/snaildos/Fifo-Browser/releases/download/{github.rawTag}/Fifo-Web-Setup-{version}.exe',
	],
});
