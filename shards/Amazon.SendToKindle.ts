export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://s3.amazonaws.com/sendtokindle/SendToKindleForPC-installer.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
