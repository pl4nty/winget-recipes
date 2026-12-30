export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://d.hearty.app/win/Hearty%20Journal.exe'],
	state: { source: 'value', value: '{version}' },
});
