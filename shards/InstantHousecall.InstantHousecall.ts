export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://pseesolutions.instanthousecall.com/dlsecure.cgi?sub=pseesolutions'],
	state: {
		source: 'response-header',
		url: 'https://pseesolutions.instanthousecall.com/dlsecure.cgi?sub=pseesolutions',
		header: 'content-length',
	},
	replace: true,
});
