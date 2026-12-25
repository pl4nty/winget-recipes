export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdfshaper.com/download.html',
		regex: /downloads\/pdfshaper_ultimate_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.pdfshaper.com/downloads/pdfshaper_ultimate_{version}.exe',
		'https://www.pdfshaper.com/downloads/pdfshaper_ultimate_{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.pdfshaper.com/release-notes.html',
	},
});
