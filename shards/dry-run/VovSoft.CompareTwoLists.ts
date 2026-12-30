export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/compare-two-lists/',
		regex: /<span class="notranslate">Compare Two Lists (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/compare-two-lists.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/compare-two-lists-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/compare-two-lists/',
	},
});
