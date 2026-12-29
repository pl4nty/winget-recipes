export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://openapi.insta360.com/app/v1/common/upgrade/link_controller_win',
		path: 'data.appVersion.download_url',
	},
	urls: ['data.appVersion.download_url'],
});
