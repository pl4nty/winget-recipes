export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.edrawsoft.cn/2download/edrawinfographic-cn.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.edrawsoft.cn/2download/edrawinfographic-cn.exe',
		header: 'last-modified',
	},
	replace: true,
});
