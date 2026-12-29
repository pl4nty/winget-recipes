export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.yxfile.com.cn/data/downloads.json',
		path: 'platforms.win.version',
	},
	urls: ['platforms.win.downloadUrl'],
});
