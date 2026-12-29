export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.iobit.com/dl/ifun-screen-recorder-setup.exe'],
	replace: true,
});
