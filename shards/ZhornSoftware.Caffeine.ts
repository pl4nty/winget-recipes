export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zhornsoftware.co.uk/caffeine/',
		regex: /class="versionheading">v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.zhornsoftware.co.uk/caffeine/caffeine.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.zhornsoftware.co.uk/caffeine/',
	},
	replace: true,
});
