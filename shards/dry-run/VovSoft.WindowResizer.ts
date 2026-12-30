export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/window-resizer/',
		regex: /<span class="notranslate">Window Resizer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/window-resizer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/window-resizer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/window-resizer/',
	},
});
