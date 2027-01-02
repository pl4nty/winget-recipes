export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://aka.ms/pbireportserverexe'],
});
