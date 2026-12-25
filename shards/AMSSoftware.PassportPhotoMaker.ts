export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ams-photo-software.com/install/PassportMakerAMS.exe'],
	state: {
		source: 'response-header',
		url: 'https://ams-photo-software.com/install/PassportMakerAMS.exe',
		header: 'etag',
	},
	replace: true,
});
