export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greatis.com/bootracer/news.htm',
		regex: /<h2 class="has-text-black">Version: (\d+(?:\.\d+)+) -/i,
	},
	urls: [
		{
			url: 'https://www.greatissoftware.com/bootracer_free.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://greatis.com/bootracer/news.htm',
	},
});
