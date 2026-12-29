export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://downloads.remarkable.com/latest/windows'],
		regex: /reMarkable-(\d+(?:[._-]\d+)*)/i,
	},
});
