export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.santesoft.com/win/sante-pacs-server/download.html',
		regex: /Sante PACS Server Version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_pacs_server.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['sante_pacs_server.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.santesoft.com/win/sante-pacs-server/whats_new.html',
	},
});
