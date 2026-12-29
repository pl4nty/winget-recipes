export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://guestbay.app/',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.guestbay.app/{version}/guestbay-{version}.msixbundle'],
	releaseNotes: {
		releaseNotesUrl: 'https://guestbay.app/help',
	},
});
