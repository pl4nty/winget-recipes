export default defineShard({
	strategy: 'xml',
	version: {
		source: 'product',
	},
	xml: {
		url: 'https://filedownload.lenovo.com/dtsw/AIMeeting/AIMeetingManager.xml',
		path: 'amm.0.url.0',
	},
	urls: ['amm.0.url.0'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
