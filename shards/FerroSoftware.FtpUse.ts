export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.ferrobackup.com/download/FtpUseInst.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.ferrobackup.com/download/FtpUseInst.exe',
		header: 'last-modified',
	},
	replace: true,
});
