export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CatBraaain',
		repo: 'wintasks',
	},
	urls: ['https://github.com/CatBraaain/wintasks/releases/download/{github.rawTag}/wintasks.exe'],
});
