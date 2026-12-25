export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://icanblink.com/changelog-windows/',
		regex: /<h2>Version (\d+(?:\.\d+)+)<\/h2>/i,
	},
	urls: [
		{
			url: 'https://blink.sipthor.net/download.phtml?download&os=nt',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://icanblink.com/changelog-windows/',
	},
});
