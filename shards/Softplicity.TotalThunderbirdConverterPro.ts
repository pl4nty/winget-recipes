export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.coolutils.com/Downloads/TotalThunderbirdConverterPro.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.coolutils.com/Downloads/TotalThunderbirdConverterPro.exe',
		header: 'etag',
	},
	replace: true,
});
