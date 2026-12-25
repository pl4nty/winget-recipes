export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bdash-app',
		repo: 'bdash',
	},
	urls: [
		'https://github.com/bdash-app/bdash/releases/download/v{version}/Bdash-Setup-{version}.exe',
	],
});
