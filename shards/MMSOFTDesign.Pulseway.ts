export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://pulseway.s3.us-east-1.amazonaws.com/website/downloads/Pulseway_x64.msi'],
	state: {
		source: 'response-header',
		url: 'https://pulseway.s3.us-east-1.amazonaws.com/website/downloads/Pulseway_x64.msi',
		header: 'etag',
	},
	replace: true,
});
