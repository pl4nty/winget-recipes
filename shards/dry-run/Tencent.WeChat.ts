export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dldir1v6.qq.com/weixin/Windows/WeChatSetup.exe'],
});
