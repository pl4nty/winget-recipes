export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.jmmgc.com/downloads/OC2025_Final.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
