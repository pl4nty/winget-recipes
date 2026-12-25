export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.kumospace.com/production/windows/x64/latest/Kumospace-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.kumospace.com/production/windows/x64/latest/Kumospace-Setup.exe',
		header: 'etag',
	},
	replace: true,
});
