export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://qmai.pro/download/windows'],
		regex: /QMaiWrite_(\d+(?:\.\d+)+)_windows_X64\.exe/i,
	},
});
