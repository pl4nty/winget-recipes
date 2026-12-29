export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://tron.jiyunhudong.com/api/sdk/check_update?pid=6922326164589517070&branch=master&buildId=&uid=',
		path: 'data.manifest.win32.urls.0',
	},
	urls: ['data.manifest.win32.urls.0'],
});
