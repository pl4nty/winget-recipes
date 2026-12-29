export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.coolutils.com/Downloads/TotalExcelConverter.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.coolutils.com/Downloads/TotalExcelConverter.exe',
		header: 'etag',
	},
	replace: true,
});
