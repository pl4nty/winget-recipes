export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://lizardsystems.com/lansend/releases/',
		regex: /\/lansend\/releases\/(\d+(?:\.\d+)+)\//i,
	},
	urls: ['https://lizardsystems.com/files/releases/lansend/lansend_setup_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://lizardsystems.com/lansend/releases/{version}/',
	},
});
