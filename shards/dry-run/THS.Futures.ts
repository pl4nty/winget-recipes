export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.10jqka.com.cn/index/download/id/580/'],
		regex: /Newhsetup_gw(\d+(?:\.\d+)+)/i,
	},
});
