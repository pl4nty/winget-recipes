export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://constructpdf.ru/en/download.html',
		regex: /ConstructPDF-(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://constructpdf.ru/files/ConstructPDF-{version}-Setup.exe'],
	releaseNotes: { releaseNotesUrl: 'https://constructpdf.ru/en/download.html#novoe' },
});
