export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.havysoft.cl/download/IE-Install.zip'],
	replace: true,
});
