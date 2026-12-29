export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.iobit.com/dl/iobit-sysinfo-setup.exe'],
	replace: true,
});
