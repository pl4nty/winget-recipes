export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DozenPartsOfTheKing',
		repo: 'glo',
	},
	urls: ['https://github.com/DozenPartsOfTheKing/glo/releases/download/v{version}/Glo.exe'],
});
