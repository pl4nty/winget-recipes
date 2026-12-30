export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.myob.com/BankLinkBooks.exe'],
});
