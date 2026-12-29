export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_tmx.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/TMX.zip',
			nestedInstallerMatches: ['TMX.exe', 'DeskExp.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/TMX.zip',
			nestedInstallerMatches: ['TMX64.exe', 'DeskExp64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_tmx_vh.xml',
	},
	replace: true,
});
