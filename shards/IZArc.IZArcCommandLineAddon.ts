export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.izarc.org/downloads/IZArcCL.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.izarc.org/downloads/IZArcCL.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.izarc.org/command-line-add-on',
	},
	replace: true,
});
