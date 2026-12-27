export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://apreltech.com/Downloads/PowerManagerSetup.msi'],
	state: {
		source: 'response-header',
		url: 'https://apreltech.com/Downloads/PowerManagerSetup.msi',
		header: 'content-length',
	},
	replace: true,
});
