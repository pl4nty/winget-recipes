export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://srf.xunfei.cn/winpc/'],
		regex: /_(\d+(?:\.\d+)+)\.exe/i,
	},
});
