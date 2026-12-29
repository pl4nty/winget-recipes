export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://sirius-release.lx.netease.com/api/pub/client/update/download-windows'],
		regex: /_(\d+(?:\.\d+)+)/i,
	},
});
