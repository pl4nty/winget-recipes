export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pdfluent.com/download/',
		regex: /(\d+(?:\.\d+)+)\/PDFluent_\d+(?:\.\d+)+_x64_en-US\.msi/i,
	},
	urls: ['https://pdfluent.com/releases/{version}/PDFluent_{version}_x64_en-US.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://pdfluent.com/changelog/',
	},
});
