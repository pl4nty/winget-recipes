export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://loomy.xunfei.cn/changelog',
		regex: /"\},\{\\"version\\":\\"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://static-res.xfinfr.com/loomy/win/Loomy-Setup-{version}.exe'],
});
