export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://xmind.app/zen/download/win64/'],
		regex: /Xmind-for-Windows-x(\d+(?:[._-]\d+)*)/i,
	},
});
