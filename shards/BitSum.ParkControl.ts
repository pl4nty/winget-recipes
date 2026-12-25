export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dl.bitsum.com/files/parkcontrolsetup64.exe'],
	state: {
		source: 'response-header',
		url: 'https://dl.bitsum.com/files/parkcontrolsetup64.exe',
		header: 'etag',
	},
	replace: true,
});
