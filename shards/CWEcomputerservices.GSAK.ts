export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://gsak.net/counter/files/GSAK9FINAL.exe'],
	state: { source: 'value', value: '{version}' },
});
