export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.isobuster.com/downloads/isobuster/isobuster_install.exe'],
});
