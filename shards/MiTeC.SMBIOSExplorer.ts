export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_smbe.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/SMBE.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['SMBE.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/SMBE.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['SMBE64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_smbe_vh.xml',
	},
	replace: true,
});
