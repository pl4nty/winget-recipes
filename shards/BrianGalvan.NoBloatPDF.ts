export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.nobloatpdf.com/download.html',
		regex: /downloads\/NoBloatPDF-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.nobloatpdf.com/downloads/NoBloatPDF-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.nobloatpdf.com/download.html',
	},
});
