export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.greatissoftware.com/reanimator.zip',
			nestedInstallerMatches: ['ReanimatorStart.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.greatissoftware.com/reanimator.zip',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://greatis.com/security/news.htm',
	},
	replace: true,
});
