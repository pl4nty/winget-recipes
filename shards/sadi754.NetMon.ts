export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sadi754',
		repo: 'netmon',
	},
	urls: [
		'https://github.com/sadi754/netmon/releases/download/v{version}/NetMon-Setup-{version}.exe',
	],
});
