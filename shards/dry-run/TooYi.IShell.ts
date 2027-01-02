export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://api.ishell.cc/download/0/cn'],
});
