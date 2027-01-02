export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.mitec.cz/Downloads/NetMet.zip'],
	state: { source: 'value', value: '{version}' },
});
