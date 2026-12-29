export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.10jqka.com.cn/index/download/id/275/'],
		regex: /THS_hevo_gc_(\d+(?:\.\d+)+)/i,
	},
});
