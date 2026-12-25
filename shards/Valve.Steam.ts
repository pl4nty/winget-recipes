export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.akamai.steamstatic.com/client/installer/SteamSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn.akamai.steamstatic.com/client/installer/SteamSetup.exe',
		header: 'etag',
	},
	replace: true,
});
