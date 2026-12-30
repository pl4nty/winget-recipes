export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://jpsoft.com/downloads/v33/tcmd.exe'],
	state: { source: 'value', value: '{version}' },
});
