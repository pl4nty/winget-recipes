export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://dl.google.com/googletalk/googletalk-setup.exe'],
	state: { source: 'value', value: '{version}' },
});
