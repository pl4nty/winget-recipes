export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://fman.io/changelog',
		regex: /id="v(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://download.fman.io/{version}/fmanSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://fman.io/changelog#v{version}',
	},
});
