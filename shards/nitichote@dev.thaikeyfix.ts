export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nchotenin-tech',
		repo: 'thaikeyfix',
	},
	urls: [
		'https://github.com/nchotenin-tech/thaikeyfix/releases/download/{github.rawTag}/thaikeyfix-{github.rawTag}-x64.exe',
	],
});
