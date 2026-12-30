export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://upgrade.varicad.com/files/VariCADViewer2027-1.04.exe'],
});
