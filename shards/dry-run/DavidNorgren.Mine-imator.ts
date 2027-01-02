export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.mineimator.com/dl/mineimator-installer'],
		regex: /version\/(\d+(?:\.\d+)+)/i,
		maxRedirects: 3,
	},
});
