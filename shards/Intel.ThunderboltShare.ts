export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://downloadmirror.intel.com/921030/TSSetup.exe'],
	state: { source: 'value', value: '{version}' },
});
