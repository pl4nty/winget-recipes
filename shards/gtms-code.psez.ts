export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gtms-code',
		repo: 'psez',
	},
	urls: ['https://github.com/gtms-code/psez/releases/download/{github.rawTag}/psez.exe'],
});
