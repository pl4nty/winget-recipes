export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.carifred.com/cleardiskinfo/',
		regex: /Current version: (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.carifred.com/cleardiskinfo/ClearDiskInfo.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.carifred.com/cleardiskinfo/about.php#changelog',
	},
});
