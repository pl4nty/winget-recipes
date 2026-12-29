export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://p-merci-windows-adapter.s3.eu-west-3.amazonaws.com/Releases/MerciAppSetup.exe'],
});
