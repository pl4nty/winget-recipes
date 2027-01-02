export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://dl.djicdn.com/downloads/dji_assistant/20210122/DJI+Assistant+2+For+MG+2.1.0.exe'],
	state: { source: 'value', value: '{version}' },
});
