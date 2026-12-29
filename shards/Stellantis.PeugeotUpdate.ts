export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://d1tik0o5ahgjm.cloudfront.net/peugeot/peugeot_update.exe'],
	state: {
		source: 'response-header',
		url: 'https://d1tik0o5ahgjm.cloudfront.net/peugeot/peugeot_update.exe',
		header: 'etag',
		method: 'get',
	},
});
