export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://www.blinkingmatters.com/files/download/eyeblink_setup.exe',
		'https://www.blinkingmatters.com/files/download/eyeblink_setup.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://www.blinkingmatters.com/files/download/eyeblink_setup.exe',
		header: 'etag',
	},
	replace: true,
});
