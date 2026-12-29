export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fettle-page',
		repo: 'fettle',
	},
	urls: [
		'https://github.com/fettle-page/fettle/releases/download/v{version}/Fettle-Setup-{version}.exe',
	],
});
