export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.iobit.com/dl/IObit-Undelete.exe'],
	replace: true,
});
