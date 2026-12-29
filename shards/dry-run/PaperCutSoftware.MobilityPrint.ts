export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://www.papercut.com/api/product/mobility-print/latest/server/windows/'],
		regex: /pc-mobility-print-(\d+(?:[._-]\d+)*)/i,
	},
});
