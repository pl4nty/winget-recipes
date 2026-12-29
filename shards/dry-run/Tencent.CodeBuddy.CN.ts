export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://www.codebuddy.cn/v2/update?platform=ide-win32-x64-user',
		path: 'url',
	},
	urls: ['url'],
});
