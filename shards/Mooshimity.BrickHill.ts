export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://brkcdn.com/downloads/BrickHillSetup.exe'],
	state: { source: 'value', value: '{version}' },
});
