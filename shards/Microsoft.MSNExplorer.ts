export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.microsoft.com/download/7/a/5/7a5c1a37-885d-4510-a835-fa3cbd7c0456/en/us/ms/MSNSUSII.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://download.microsoft.com/download/7/a/5/7a5c1a37-885d-4510-a835-fa3cbd7c0456/en/us/ms/MSNSUSII.exe',
		header: 'etag',
	},
	replace: true,
});
