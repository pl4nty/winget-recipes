export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://pc.weixin.qq.com/',
		regex: /WeChatWin_(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://dldir1v6.qq.com/weixin/Universal/Windows/WeChatWin_{version}.exe'],
});
