export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/merge-xml-files/',
		regex: /<span class="notranslate">Merge XML Files (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/merge-xml-files.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/merge-xml-files-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/merge-xml-files/',
	},
});
