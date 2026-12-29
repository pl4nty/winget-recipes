export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://telerik-fiddler.s3.amazonaws.com/fiddler/addons/fiddlerpdfviewsetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://telerik-fiddler.s3.amazonaws.com/fiddler/addons/fiddlerpdfviewsetup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.telerik.com/fiddler/add-ons',
	},
	replace: true,
});
