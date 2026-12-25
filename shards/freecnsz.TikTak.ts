export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'freecnsz',
		repo: 'TikTak',
	},
	urls: ['https://github.com/freecnsz/TikTak/releases/download/{github.rawTag}/TikTak.msi'],
});
