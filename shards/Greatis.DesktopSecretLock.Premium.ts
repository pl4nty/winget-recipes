export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greatis.com/desktopsecretlock/news.htm',
		regex: /<h2 class="has-text-black">Version: (\d+(?:\.\d+)+) -/i,
	},
	urls: [
		{
			url: 'https://www.greatissoftware.com/desktopsecretlock_premium.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://greatis.com/desktopsecretlock/news.htm',
	},
});
