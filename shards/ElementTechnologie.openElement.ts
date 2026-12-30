export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://openelement.uk/Files/Other/openElement.exe'],
});
