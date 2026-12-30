export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://downloads.eligian.com/piicrawler-cli-windows-signed.zip'],
});
