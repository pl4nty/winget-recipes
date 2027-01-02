export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://snap.berkeley.edu/old_site/BYOB%203.1.1%20Setup.exe'],
	state: { source: 'value', value: '{version}' },
});
