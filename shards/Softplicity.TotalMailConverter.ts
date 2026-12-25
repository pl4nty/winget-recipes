export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.coolutils.com/Downloads/TotalMailConverter.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.coolutils.com/Downloads/TotalMailConverter.exe',
		header: 'etag',
	},
	replace: true,
});
