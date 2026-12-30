export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://weixin.qq.com/updates',
		regex: /WeChatWin_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://dldir1v6.qq.com/weixin/Universal/Windows/WeChatWin_{version}.exe'],
});
