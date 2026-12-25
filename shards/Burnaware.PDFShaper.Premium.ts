export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdfshaper.com/download.html',
		regex: /pdfshaper_premium_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.pdfshaper.com/downloads/pdfshaper_premium_{version}.exe',
		'https://www.pdfshaper.com/downloads/pdfshaper_premium_{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.pdfshaper.com/release-notes.html',
	},
});
