export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://eu.diskinternals.com/download/Linux_Recovery.exe'],
	state: { source: 'value', value: '{version}' },
});
