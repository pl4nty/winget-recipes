export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://dl.graphisoft.com/ftp/techsupport/downloads/BIMx/BIMx-2022.4-4567-1.0.exe'],
	state: { source: 'value', value: '{version}' },
});
