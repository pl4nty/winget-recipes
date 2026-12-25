export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FlorianFe',
		repo: 'Cells',
	},
	urls: ['https://github.com/FlorianFe/Cells/releases/download/{github.rawTag}/Cells.exe'],
});
