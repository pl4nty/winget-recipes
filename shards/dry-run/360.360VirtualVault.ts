export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://free.360totalsecurity.com/totalsecurity/360SafeWallet/Setup.exe'],
});
