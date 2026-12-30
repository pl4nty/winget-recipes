export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ftp.hp.com/pub/softpaq/sp165501-166000/sp165958.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
