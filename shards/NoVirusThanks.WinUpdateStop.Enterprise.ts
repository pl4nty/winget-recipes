export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.winupdatestop.com/changelog/',
		regex: /<\/i>\s*v(\d+(?:\.\d+)+)\s+&mdash;/i,
	},
	urls: ['https://downloads.winupdatestop.com/latest/winupdatestop-enterprise/setup'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.winupdatestop.com/changelog/',
	},
	replace: true,
});
