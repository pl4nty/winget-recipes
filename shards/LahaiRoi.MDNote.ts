export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lahai-Roi',
		repo: 'MDNote',
	},
	urls: [
		'https://github.com/Lahai-Roi/MDNote/releases/download/v{version}/MDNote-Setup-{version}.exe',
	],
});
