export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://work.n.cn/pkg/win/Namiwork.exe'],
		regex: /Namiwork_(\d+(?:\.\d+)+)/i,
	},
});
