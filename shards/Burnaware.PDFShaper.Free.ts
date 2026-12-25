export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdfshaper.com/download.html',
		regex: /pdfshaper_free_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.pdfshaper.com/downloads/pdfshaper_free_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.pdfshaper.com/release-notes.html',
	},
});
