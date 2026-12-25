export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.coinomi.com/en/downloads/',
		regex: /coinomi-wallet-(\d+(?:\.\d+)+)-win64\.exe/i,
	},
	urls: ['https://storage.coinomi.com/binaries/desktop/coinomi-wallet-{version}-win64.exe'],
});
