export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.conceptworld.com/RecentX/RevisionHistory',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.conceptworld.com/Downloads/RecentX/RecentXSetup.exe',
		'https://www.conceptworld.com/Downloads/RecentX/RecentXSetup32.exe',
	],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.conceptworld.com/RecentX/RevisionHistory',
	},
});
