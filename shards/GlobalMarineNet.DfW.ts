export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['http://downloads.globalmarinenet.com/downloads/SetupDfW.EXE'],
});
