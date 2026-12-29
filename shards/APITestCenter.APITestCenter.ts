export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'apitestcenter',
		repo: 'apitestcenter',
	},
	urls: [
		'https://github.com/apitestcenter/apitestcenter/releases/download/v{version}/APITestCenter-Setup-{version}.exe',
	],
});
