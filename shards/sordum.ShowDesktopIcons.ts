export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sordum.org/9341/',
		regex: /<title>Show Desktop Icons\s+v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.sordum.org/files/downloads.php?st-show-desktop-icons',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['sDeskIcon.exe'],
		},
		{
			url: 'https://www.sordum.org/files/downloads.php?st-show-desktop-icons',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['sDeskIcon_x64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sordum.org/9341/',
	},
	replace: true,
});
