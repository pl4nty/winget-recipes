export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ebhelper.cdn-static.abchina.com.cn/ebhelper/ebhelper.exe'],
});
