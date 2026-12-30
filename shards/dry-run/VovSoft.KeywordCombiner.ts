export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/keyword-combiner/',
		regex: /<span class="notranslate">Keyword Combiner (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/keyword-combiner.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/keyword-combiner-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/keyword-combiner/',
	},
});
