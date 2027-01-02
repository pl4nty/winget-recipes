export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://cdn-firework.com/fw/download/packages/FireworkInstaller.exe'],
	state: { source: 'value', value: '{version}' },
});
