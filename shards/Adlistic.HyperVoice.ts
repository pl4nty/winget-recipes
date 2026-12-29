export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hypervoice.app',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://hypervoice.app/api/download/latest?version={version}&source=winget'],
	releaseNotes: {
		releaseNotesUrl: 'https://hypervoice.app/changelog',
	},
});
