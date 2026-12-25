export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://claw.360.cn/pkg/namiclaw.exe'],
		regex: /\/se\/namiclaw_?(\d+(?:\.\d+)+)\.exe$/i,
	},
});
