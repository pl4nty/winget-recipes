export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flint-lang',
		repo: 'fip',
	},
	urls: ['https://github.com/flint-lang/fip/releases/download/{github.rawTag}/fip-c.exe'],
});
