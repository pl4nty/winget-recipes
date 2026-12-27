export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/xml/app_exe_vh.xml',
		regex: /<VERSION>(\d+(?:\.\d+)+)<\/VERSION>/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/EXE.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['EXE64.exe', 'EXE.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/EXE.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['EXE.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_exe_vh.xml',
	},
});
