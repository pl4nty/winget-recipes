export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gtjevptje',
		repo: 'Macronaut',
	},
	urls: ['https://github.com/gtjevptje/Macronaut/releases/download/{github.rawTag}/Macronaut.exe'],
});
