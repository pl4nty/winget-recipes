export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ftp.hp.com/pub/softpaq/sp174001-174500/sp174215.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
