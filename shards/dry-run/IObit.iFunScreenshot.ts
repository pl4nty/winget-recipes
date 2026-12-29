export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.iobit.com/dl/ifun-screenshot-setup.exe'],
	replace: true,
});
