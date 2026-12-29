export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_wrr.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/WRR.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['WRR.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/WRR.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['WRR64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_wrr_vh.xml',
	},
	replace: true,
});
