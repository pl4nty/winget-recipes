export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'laike9m',
		repo: 'TheySay',
	},
	urls: [
		'https://github.com/laike9m/TheySay/releases/download/v{version}/TheySay-Setup-{version}.exe',
	],
});
