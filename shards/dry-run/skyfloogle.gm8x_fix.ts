export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skyfloogle',
		repo: 'gm8x_fix',
	},
	urls: ['https://github.com/skyfloogle/gm8x_fix/releases/download/v{version}/gm8x_fix.exe'],
});
