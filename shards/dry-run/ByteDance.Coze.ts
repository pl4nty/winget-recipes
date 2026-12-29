export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://tron.jiyunhudong.com/api/sdk/check_update2?pid=7617773946401724698&uid=0&buildId=0',
		path: 'data.manifest.win32.version',
	},
	urls: [
		'data.manifest.win32.urls.1.download_urls.x64',
		'data.manifest.win32.urls.0.download_urls.x64',
	],
});
