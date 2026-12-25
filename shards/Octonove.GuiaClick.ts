export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Octonove',
		repo: 'guiaclick',
	},
	urls: ['https://github.com/Octonove/guiaclick/releases/download/v{version}/GuiaClick-Setup.exe'],
});
