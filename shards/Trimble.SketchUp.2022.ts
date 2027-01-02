export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://download.sketchup.com/SketchUpPro-2022-0-354-126.exe'],
	state: { source: 'value', value: '{version}' },
});
