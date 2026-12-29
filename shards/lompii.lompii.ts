export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lompii-app',
		repo: 'lompii',
	},
	urls: [
		'https://github.com/lompii-app/lompii/releases/download/v{version}/lompii-Setup-{version}.exe',
	],
});
