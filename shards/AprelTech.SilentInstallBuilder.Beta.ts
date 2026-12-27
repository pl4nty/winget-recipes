export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://apreltech.com/Downloads/SibSetupBeta.msi'],
	state: {
		source: 'response-header',
		url: 'https://apreltech.com/Downloads/SibSetupBeta.msi',
		header: 'content-length',
	},
	replace: true,
});
