export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://axure.cachefly.net/versions/9-0/AxureRP-Setup-3754.exe'],
	state: {
		source: 'response-header',
		url: 'https://axure.cachefly.net/versions/9-0/AxureRP-Setup-3754.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.axure.com/changelog',
	},
	replace: true,
});
