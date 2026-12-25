export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ARYAN443swin',
		repo: 'CsvPeek',
	},
	urls: ['https://github.com/ARYAN443swin/CsvPeek/releases/download/{github.rawTag}/CsvPeek.msi'],
});
