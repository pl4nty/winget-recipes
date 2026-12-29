export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://coolconfig.danfoss.com/coolconfig/coolconfig.exe'],
});
