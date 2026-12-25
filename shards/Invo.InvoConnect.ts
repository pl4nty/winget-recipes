export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://invo.blob.core.windows.net/clienttools/InvoConnect/InvoConnect.msi'],
	state: {
		source: 'response-header',
		url: 'https://invo.blob.core.windows.net/clienttools/InvoConnect/InvoConnect.msi',
		header: 'etag',
	},
	replace: true,
});
