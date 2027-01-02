export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://github.com/microsoft/busiotools/releases/download/v2.8.0/Dependencies.zip'],
});
