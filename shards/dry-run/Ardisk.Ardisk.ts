export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ardisk.cn/download/windows/ardisk-setup.exe'],
});
