export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://github.com/MaxyMaxTheDev/clear-clipboard/releases/download/pizza/ClipboardClear.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/MaxyMaxTheDev/clear-clipboard/releases/download/pizza/ClipboardClear.exe',
		header: 'etag',
	},
	replace: true,
});
