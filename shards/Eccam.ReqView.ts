export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.reqview.com/release-notes/latest/',
		regex: /<h2 id="rel-[\d-]+"[^>]*>ReqView (?<version>\d+(?:\.\d+)+)</i,
	},
	urls: ['https://reqview.s3.eu-central-1.amazonaws.com/updates/{version}/win64/ReqViewSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.reqview.com/release-notes/latest/#rel-{version|.|-}',
	},
});
