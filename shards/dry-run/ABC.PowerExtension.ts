export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://perbank.cdn-static.abchina.com/POBNew/ext/PowerExtensionABC.exe'],
});
