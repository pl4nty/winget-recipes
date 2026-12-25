export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ams-photo-software.com/install/InteriorDesign3DAMS.exe'],
	state: {
		source: 'response-header',
		url: 'https://ams-photo-software.com/install/InteriorDesign3DAMS.exe',
		header: 'etag',
	},
	replace: true,
});
