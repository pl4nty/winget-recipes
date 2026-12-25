export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.info.apple.com/Mac_OS_X/061-4417.20080306.Cdvd5/ODSSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.info.apple.com/Mac_OS_X/061-4417.20080306.Cdvd5/ODSSetup.exe',
		header: 'etag',
	},
	replace: true,
});
