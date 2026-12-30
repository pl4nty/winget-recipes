export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://mitec.cz/Downloads/WFA.zip'],
	state: { source: 'value', value: '{version}' },
});
