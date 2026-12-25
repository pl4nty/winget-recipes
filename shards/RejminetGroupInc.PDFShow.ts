export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IanDarwin',
		repo: 'pdfshow',
	},
	urls: [
		'https://github.com/IanDarwin/pdfshow/releases/download/{github.rawTag}/PDFShow-{version}.msi',
	],
});
