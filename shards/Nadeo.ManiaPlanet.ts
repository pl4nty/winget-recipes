export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://nadeo-download.cdn.ubi.com/maniaplanet/Maniaplanet_Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://nadeo-download.cdn.ubi.com/maniaplanet/Maniaplanet_Setup.exe',
		header: 'etag',
	},
	replace: true,
});
