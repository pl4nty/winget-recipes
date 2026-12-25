export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://te4.org/download',
		regex: /do-download\/tome-(?<version>\d+(?:\.\d+)+)\/t-engine4-src-/i,
	},
	urls: [
		{
			url: 'https://te4.org/do-download/tome-{version}/t-engine4-windows-{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://te4.org/blogs/darkgod',
	},
});
