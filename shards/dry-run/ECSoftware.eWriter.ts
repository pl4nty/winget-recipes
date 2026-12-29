export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.helpandmanual.com/download/ewriter-setup.exe'],
});
