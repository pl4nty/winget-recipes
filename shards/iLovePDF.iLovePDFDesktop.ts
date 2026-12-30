export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://old.ilovepdf.com/desktop/iLovePDF%20Desktop%20Installer.exe'],
	state: { source: 'value', value: '{version}' },
});
