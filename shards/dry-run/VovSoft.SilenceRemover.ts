export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/silence-remover/',
		regex: /<span class="notranslate">Silence Remover (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/silence-remover.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://files.vovsoft.com/silence-remover-portable.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/silence-remover/',
	},
});
