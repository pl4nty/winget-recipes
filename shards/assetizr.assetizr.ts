export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://dist.assetizr.com/Assetizr%20Setup%203.2.2.exe'],
	state: { source: 'value', value: '{version}' },
});
