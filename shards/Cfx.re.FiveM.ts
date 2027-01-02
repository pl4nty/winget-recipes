export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://runtime.fivem.net/client/FiveM.exe'],
	state: { source: 'value', value: '{version}' },
});
