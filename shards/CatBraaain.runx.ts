export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CatBraaain',
		repo: 'runx',
	},
	urls: ['https://github.com/CatBraaain/runx/releases/download/{github.rawTag}/runx.exe'],
});
