export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.havysoft.cl/download/ME_Install.zip'],
});
