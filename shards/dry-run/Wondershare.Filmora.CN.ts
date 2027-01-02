export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://pc-api.wondershare.cc/v2/product/check-upgrade?pid=13770&client_sign={}&version=14.0.0.0&platform=win_x64',
		path: 'data.full.url',
	},
	urls: ['data.full.url'],
});
