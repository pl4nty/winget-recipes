export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cornradio',
		repo: 'pausemygame',
		tagRegex: /-wpf$/,
	},
	urls: ['https://github.com/cornradio/pausemygame/releases/download/{github.rawTag}/wpf.zip'],
});
