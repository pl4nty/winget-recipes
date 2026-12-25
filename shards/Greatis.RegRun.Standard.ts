export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://greatissoftware.com/regruns.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://greatissoftware.com/regruns.zip',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://greatis.com/security/news.htm',
	},
	replace: true,
});
