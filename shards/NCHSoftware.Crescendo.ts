export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nch.com.au/notation/versions.html',
		regex: /<h2>Version (\d+(?:\.\d+)+)<\/h2>\s*Windows Release/i,
	},
	urls: ['https://www.nch.com.au/components/crescendosetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.nch.com.au/notation/versions.html',
	},
});
