export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.prelectronics.com/media/pqybiwcy/preset.exe'],
	state: { source: 'value', value: '{version}' },
});
