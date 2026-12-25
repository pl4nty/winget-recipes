export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://jetscreenshot.com/jetScreenshot-setup.exe'],
	replace: true,
});
