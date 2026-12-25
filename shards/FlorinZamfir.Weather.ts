export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sneakysyntax9',
		repo: 'Weather',
	},
	urls: ['https://github.com/sneakysyntax9/Weather/releases/download/{github.rawTag}/Weather.exe'],
});
