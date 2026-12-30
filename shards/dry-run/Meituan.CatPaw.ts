export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://catx.nocode.cn/api/gateway/ide/latest?platform=win32-x64',
		path: 'data.version',
	},
	urls: ['data.url'],
});
