export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sordum.org/7615/',
		regex: /<title>Easy Context menu v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.sordum.org/files/downloads.php?easy-context-menu',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sordum.org/7615/',
	},
});
