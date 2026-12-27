export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://lingma-api.tongyi.aliyun.com/algo/api/update/win32-x64-user/stable/latest',
		path: 'productVersion',
	},
	version: {
		source: 'product',
	},
	urls: ['url'],
});
