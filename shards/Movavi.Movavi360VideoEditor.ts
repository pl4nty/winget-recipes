export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cs18.movavi.com/dl/Movavi360VideoEditorSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://cs18.movavi.com/dl/Movavi360VideoEditorSetup.exe',
		header: 'etag',
	},
	replace: true,
});
