export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://download.sketchup.com/SketchUpViewer-2022-0-316-108.exe'],
	state: { source: 'value', value: '{version}' },
});
