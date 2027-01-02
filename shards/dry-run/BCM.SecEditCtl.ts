export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://pbank.bankcomm.cn/personbank/download/SecEditCFCAforBoCom.exe'],
});
