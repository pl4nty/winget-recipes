export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.iobit.com/dl/protected-folder-setup.exe'],
	replace: true,
});
