export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stardock.com/products/curtains/history',
		regex: /Curtains (\d+(?:\.\d+)+) \(Released/i,
	},
	urls: ['https://cdn.stardock.us/downloads/public/software/curtains/Curtains_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.stardock.com/products/curtains/history',
	},
});
