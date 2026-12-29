export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.10jqka.com.cn/index/download/id/84/'],
		regex: /THS_insoft_(\d+(?:\.\d+)+)/i,
	},
});
