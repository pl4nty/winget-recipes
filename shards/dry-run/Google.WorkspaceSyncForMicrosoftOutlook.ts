export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.google.com/a/answer/153463?hl=en',
		regex: /-notes-for-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dl.google.com/dl/google-apps-sync/enterprise_gsync.msi',
		'https://dl.google.com/dl/google-apps-sync/x64/enterprise_gsync.msi',
	],
});
