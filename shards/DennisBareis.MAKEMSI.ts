export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://makemsi-manual.dennisbareis.com/changehistory.htm',
		regex: /title='MAKEMSI version at (\d+\.\d+)'/i,
	},
	urls: [
		{
			url: 'https://dennisbareis.com/zips_fw/makemsi.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['MakeMsi.msi'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://makemsi-manual.dennisbareis.com/changehistory.htm',
	},
});
