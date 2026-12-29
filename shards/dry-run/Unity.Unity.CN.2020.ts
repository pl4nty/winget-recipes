export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://public-cdn.cloud.unitychina.cn/hub/prod/releases-win32.json',
		path: 'official.0.version',
	},
	urls: ['official.0.downloadUrl'],
});
