export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.iobit.com/dl/iobit-software-updater-setup.exe'],
	replace: true,
});
