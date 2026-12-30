export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/json-beautifier/',
		regex: /<span class="notranslate">JSON Beautifier (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/json-beautifier.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/json-beautifier-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/json-beautifier/',
	},
});
