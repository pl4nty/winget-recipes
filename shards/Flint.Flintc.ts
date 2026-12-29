export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flint-lang',
		repo: 'flintc',
	},
	urls: ['https://github.com/flint-lang/flintc/releases/download/{github.rawTag}/flintc.exe'],
});
