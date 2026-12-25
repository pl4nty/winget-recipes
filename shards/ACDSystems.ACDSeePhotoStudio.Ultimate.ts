export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.acdsee.com/en/products/photo-studio-ultimate/',
		regex:
			/dl\.acdsystems\.com\/acdsee\/en\/(?<file>acdsee-photo-studio-ultimate-(?<version>\d+(?:-\d+)+)-win-en\.exe)/i,
	},
	version: {
		source: 'product',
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
		releaseNotesUrl:
			'https://www.acdsee.com/en/support/photo-studio-ultimate/changelog/#:~:text=Version-,{version},-(',
	},
});
