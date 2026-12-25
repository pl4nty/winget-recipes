export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softperfect.com/products/changelog.php?product_id=18',
		regex: /white-space:nowrap;">(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.softperfect.com/download/freeware/cacherelocator_portable.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['x64/cacherelocator.exe'],
		},
		{
			url: 'https://www.softperfect.com/download/freeware/cacherelocator_portable.zip',
			overrides: {
				Architecture: 'arm64',
			},
			nestedInstallerMatches: ['arm64/cacherelocator.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.softperfect.com/products/changelog.php?product_id=18',
	},
});
