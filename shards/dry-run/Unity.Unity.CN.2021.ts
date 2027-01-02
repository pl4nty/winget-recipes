export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://public-cdn.cloud.unitychina.cn/hub/prod/releases-win32.json',
		path: 'official.0.downloadUrl',
	},
	urls: ['official.0.downloadUrl'],
});
