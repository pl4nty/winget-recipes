export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dlsev.boc.cn/support/secWidgets/SecEdit.BOC.exe'],
});
