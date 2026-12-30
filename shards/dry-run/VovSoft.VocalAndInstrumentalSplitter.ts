export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vocal-and-instrumental-splitter/',
		regex:
			/<span class="notranslate">Vocal and Instrumental Splitter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/vocal-and-instrumental-splitter.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/vocal-and-instrumental-splitter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vocal-and-instrumental-splitter/',
	},
});
