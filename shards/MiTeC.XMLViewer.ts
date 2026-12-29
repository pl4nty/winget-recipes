export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_xmlview.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/XMLView.zip',
			nestedInstallerMatches: ['XMLView.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/XMLView.zip',
			nestedInstallerMatches: ['XMLView64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_xmlview_vh.xml',
	},
	replace: true,
});
