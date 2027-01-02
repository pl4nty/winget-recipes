export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://mitec.cz/Downloads/IconExplorer.zip'],
	state: { source: 'value', value: '{version}' },
});
