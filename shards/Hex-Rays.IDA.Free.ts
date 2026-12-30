export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://out7.hex-rays.com/files/idafree84_windows.exe'],
	state: { source: 'value', value: '{version}' },
});
