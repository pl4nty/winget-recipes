export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://deploy.drofus.com/stable/setup.exe'],
});
