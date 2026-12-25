export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gameshowpro',
		repo: 'BgRaster',
	},
	urls: ['https://github.com/gameshowpro/BgRaster/releases/download/v{version}/BgRaster.zip'],
});
