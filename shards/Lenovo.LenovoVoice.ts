export default defineShard({
	strategy: 'xml',
	version: {
		source: 'product',
	},
	xml: {
		url: 'https://filedownload.lenovo.com/dtsw/LVA/LenovoVoice.xml',
		path: 'lva.0.url.0',
	},
	urls: ['lva.0.url.0'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
