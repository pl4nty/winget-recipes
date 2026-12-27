export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1zilc',
		repo: 'fishing-funds',
	},
	urls: [
		'https://github.com/1zilc/fishing-funds/releases/download/v{version}/Fishing-Funds-Setup-{version}.exe',
	],
});
