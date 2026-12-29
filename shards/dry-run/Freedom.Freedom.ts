export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.freedom.to/installers/FreedomSetup.exe'],
});
