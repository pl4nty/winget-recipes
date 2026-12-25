export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.acdsee.com/en/products/photo-studio-professional/',
		regex:
			/fusion-toggle-heading>(\d+(?:\.\d+)+)<[\s\S]*?href=https:\/\/dl\.acdsystems\.com\/acdsee\/en\/(?<file>acdsee-photo-studio-professional-\d+(?:-\d+)+-win-en\.exe)/i,
	},
	urls: [
		{
			url: 'https://dl.acdsystems.com/acdsee/en/{captures.file}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.acdsee.com/en/support/photo-studio-professional/changelog/',
	},
});
