export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_netscan.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/NetScan.zip',
			nestedInstallerMatches: ['NetScan.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/NetScan.zip',
			nestedInstallerMatches: ['NetScan64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_netscan_vh.xml',
	},
	replace: true,
});
