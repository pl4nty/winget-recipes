export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://gimespace.com/GMSRAMPro.exe', 'https://gimespace.com/GMSRAMProX64.exe'],
	state: {
		source: 'response-header',
		url: 'https://gimespace.com/GMSRAMProX64.exe',
		header: 'etag',
	},
	replace: true,
});
