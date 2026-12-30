export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://downloads.guitar-pro.com/gp8/stable/guitar-pro-8-setup.exe'],
});
