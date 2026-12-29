export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.coolutils.com/Downloads/TotalImageConverter.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.coolutils.com/Downloads/TotalImageConverter.exe',
		header: 'etag',
	},
	replace: true,
});
