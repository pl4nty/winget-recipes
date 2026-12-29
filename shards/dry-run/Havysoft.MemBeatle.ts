export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.havysoft.cl/download/MB_Install.zip'],
});
