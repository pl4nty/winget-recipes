export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.greatis.com/delphicb/freedownload/wdsetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.greatis.com/delphicb/freedownload/wdsetup.exe',
		header: 'etag',
	},
	replace: true,
});
