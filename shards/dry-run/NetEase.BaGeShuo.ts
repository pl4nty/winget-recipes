export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://codown.youdao.com/bageshuo/bageshuo-x64-setup.exe'],
});
