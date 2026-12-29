export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://work.weixin.qq.com/wework_admin/commdownload?platform=win'],
		regex: /WeCom_(\d+(?:\.\d+)+)/i,
	},
});
