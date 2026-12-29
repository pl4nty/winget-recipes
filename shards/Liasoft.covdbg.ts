export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://covdbg.com/',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.covdbg.com/covdbg-{version}-x64.msi',
		'https://downloads.covdbg.com/covdbg-{version}-arm64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://covdbg.com/news/',
	},
});
