export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.santesoft.com/win/sante-pacs-server-pg/whats_new.html',
		regex: /What's new in version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_pacs_server_pg.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['sante_pacs_server_pg.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.santesoft.com/win/sante-pacs-server-pg/whats_new.html',
	},
});
