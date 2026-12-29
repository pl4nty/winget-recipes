export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.santesoft.com/downloads.html',
		regex: /win\/sante-worklist-server\/download\.html">Download version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_worklist_server.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['sante_worklist_server.exe'],
		},
	],
});
