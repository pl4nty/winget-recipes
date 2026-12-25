export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'J3n5en',
		repo: 'EnsoCode',
	},
	urls: [
		'https://github.com/J3n5en/EnsoCode/releases/download/v{version}/EnsoCode-Setup-{version}.exe',
	],
});
