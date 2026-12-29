export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://update.rode.com/rc-app/asio/RODECasterASIO.zip',
			nestedInstallerMatches: ['RODECasterASIO ('],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://update.rode.com/rc-app/asio/RODECasterASIO.zip',
		header: 'etag',
	},
	replace: true,
});
