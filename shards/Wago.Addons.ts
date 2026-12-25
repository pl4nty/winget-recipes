export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://wago-addons.ams3.digitaloceanspaces.com/app_latest/WagoApp_Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://wago-addons.ams3.digitaloceanspaces.com/app_latest/WagoApp_Setup.exe',
		header: 'etag',
	},
});
