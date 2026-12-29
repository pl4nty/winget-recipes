export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://desktop.downloads.quick.aws.com/windows/x64/Amazon-Quick.exe'],
});
