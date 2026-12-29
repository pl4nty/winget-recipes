export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://muse-cdn.com/Muse_Hub.exe'],
});
