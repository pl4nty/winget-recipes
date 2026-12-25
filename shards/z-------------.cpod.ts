export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'z-------------',
		repo: 'CPod',
	},
	urls: [
		'https://github.com/z-------------/CPod/releases/download/v{version}/CPod-Setup-{version}.exe',
	],
});
