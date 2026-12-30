export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.iobit.com/dl/rpg-setup.exe'],
	replace: true,
});
