export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://pubhtml5.com/download/pub-html5.zip'],
	state: { source: 'value', value: '{version}' },
});
