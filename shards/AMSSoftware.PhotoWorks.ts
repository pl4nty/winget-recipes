export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ams-photo-software.com/install/PhotoWorksAMS.exe'],
	state: {
		source: 'response-header',
		url: 'https://ams-photo-software.com/install/PhotoWorksAMS.exe',
		header: 'etag',
	},
	replace: true,
});
