export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://upgrade01.sky.shoretel.com/ClientInstall'],
});
