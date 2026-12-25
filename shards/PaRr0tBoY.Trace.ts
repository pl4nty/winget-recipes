export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PaRr0tBoY',
		repo: 'Trace',
	},
	urls: [
		'https://github.com/PaRr0tBoY/Trace/releases/download/v{version}/Trace-Setup-{version}.exe',
	],
});
