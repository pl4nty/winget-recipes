export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.allen-heath.com/content/uploads/2024/06/dLive-Director-V2.00-Installer.zip'],
	state: { source: 'value', value: '{version}' },
});
