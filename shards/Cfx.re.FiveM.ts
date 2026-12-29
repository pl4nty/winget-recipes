export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://content.cfx.re/mirrors/client_download/FiveM.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
