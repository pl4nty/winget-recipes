export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://download.sketchup.com/SketchUpStudio-2023-1-340-117.exe'],
	state: { source: 'value', value: '{version}' },
});
