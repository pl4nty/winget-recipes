export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://scrivener.s3.amazonaws.com/Scrivener-installer.exe'],
});
