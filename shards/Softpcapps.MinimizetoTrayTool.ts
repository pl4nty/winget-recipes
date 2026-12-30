export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.4dots-software.com/downloads/MinimizeToTrayToolSetup.exe'],
	state: { source: 'value', value: '{version}' },
});
