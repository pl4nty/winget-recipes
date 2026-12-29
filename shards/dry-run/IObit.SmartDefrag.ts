export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.iobit.com/dl/smart-defrag-setup.exe'],
	replace: true,
});
