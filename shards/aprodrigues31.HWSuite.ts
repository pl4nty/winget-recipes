export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aprodrigues31',
		repo: 'HWSuite',
	},
	urls: [
		'https://github.com/aprodrigues31/HWSuite/releases/download/v{version}/hwsuite-setup-{version}.exe',
	],
});
