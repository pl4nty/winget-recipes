export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://update.rode.com/rc-app/RODECaster_App_WIN.zip',
			nestedInstallerMatches: ['RODECaster App ('],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://update.rode.com/rc-app/RODECaster_App_WIN.zip',
		header: 'etag',
	},
	replace: true,
});
