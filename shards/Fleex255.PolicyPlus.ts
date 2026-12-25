export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fleex255',
		repo: 'PolicyPlus',
	},
	urls: ['https://github.com/Fleex255/PolicyPlus/releases/download/{github.rawTag}/PolicyPlus.exe'],
});
