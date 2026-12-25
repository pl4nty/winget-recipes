export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.2brightsparks.com/assets/software/UndeleteOnClick_Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.2brightsparks.com/assets/software/UndeleteOnClick_Setup.exe',
		header: 'last-modified',
	},
});
