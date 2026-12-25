export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hushglass.com/download',
		regex: /Hushglass-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://hushglass.com/Hushglass-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://hushglass.com/release-notes',
	},
});
