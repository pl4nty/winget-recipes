export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.osarmor.com/changelog/',
		regex: /<\/i> v(\d+(?:\.\d+)+)/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.osarmor.com/changelog/',
	},
	urls: ['https://downloads.osarmor.com/latest/osarmor-enterprise/setup'],
	replace: true,
});
