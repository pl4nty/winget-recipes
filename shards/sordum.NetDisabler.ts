export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sordum.org/9660/',
		regex: /<title>Net Disabler\s+v(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.sordum.org/files/download/net-disabler/NetDisabler.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['NetDisabler.exe'],
		},
		{
			url: 'https://www.sordum.org/files/download/net-disabler/NetDisabler.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['NetDisabler_x64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sordum.org/9660/',
	},
	replace: true,
});
