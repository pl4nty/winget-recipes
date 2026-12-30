export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://aluigi.altervista.org/papers/quickbms.zip'],
	state: { source: 'value', value: '{version}' },
});
