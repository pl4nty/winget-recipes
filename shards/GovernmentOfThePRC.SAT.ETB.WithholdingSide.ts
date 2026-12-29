export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://file.etax.chinatax.gov.cn/bbxzdownload/kjkhd/ETax.exe'],
	state: {
		source: 'response-header',
		url: 'https://file.etax.chinatax.gov.cn/bbxzdownload/kjkhd/ETax.exe',
		header: 'etag',
	},
});
