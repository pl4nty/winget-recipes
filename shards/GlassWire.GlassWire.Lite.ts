export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://download.glasswire.com/f/GlassWireLiteSetup.exe'],
	state: { source: 'value', value: '{version}' },
});
