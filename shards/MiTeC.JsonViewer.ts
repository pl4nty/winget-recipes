export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_jsonview.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/JSONView.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['JSONView.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/JSONView.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['JSONView64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_jsonview_vh.xml',
	},
	replace: true,
});
