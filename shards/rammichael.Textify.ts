export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ramensoftware.com/downloads/textify_setup.exe?changelog',
		regex: /<b>v(\d+(?:\.\d+)+) \(/i,
	},
	urls: ['https://ramensoftware.com/downloads/textify_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://ramensoftware.com/downloads/textify_setup.exe?changelog',
	},
});
