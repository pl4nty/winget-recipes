export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://lingma-api.tongyi.aliyun.com/algo/api/qodercn/update/win32-x64-user/stable/1.0.0',
		path: 'productVersion',
	},
	version: {
		source: 'product',
	},
	urls: ['url', 'https://ide.qoder.com.cn/qoder/release/{version}/QoderCNIDESetup-x64.exe'],
});
