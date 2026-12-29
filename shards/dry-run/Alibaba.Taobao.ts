export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://tblifecdn.taobao.com/taobaopc/taobao-shop.exe'],
});
