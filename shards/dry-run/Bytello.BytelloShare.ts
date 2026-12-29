export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ssp.bytello.com/download?agent=d', 'https://ssp.bytello.com/download?agent=g'],
});
