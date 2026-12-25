export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.rescuetime.com/installers/RescueTimeInstaller_X.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.rescuetime.com/installers/RescueTimeInstaller_X.exe',
		header: 'etag',
	},
	replace: true,
});
