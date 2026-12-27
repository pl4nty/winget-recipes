export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.syshardener.com/changelog/',
		regex: /<\/i>\s*v(\d+(?:\.\d+)+)\s+&mdash;/i,
	},
	urls: ['https://downloads.syshardener.com/latest/syshardener/setup'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.syshardener.com/changelog/',
	},
	replace: true,
});
