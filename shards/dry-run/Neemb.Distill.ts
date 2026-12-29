export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://utils.distill.io/electron/download/alpha/win32/x64/latest'],
		regex: /-(\d+\.\d+\.\d+-beta)/i,
	},
});
