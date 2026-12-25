export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Octonove',
		repo: 'pdflocal',
	},
	urls: ['https://github.com/Octonove/pdflocal/releases/download/v{version}/PDFLocal-Setup.exe'],
});
