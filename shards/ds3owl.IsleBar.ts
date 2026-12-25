export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ds3owl',
		repo: 'islebar',
	},
	urls: [
		'https://github.com/ds3owl/islebar/releases/download/v{version}/IsleBar-Setup-{version}.exe',
	],
});
