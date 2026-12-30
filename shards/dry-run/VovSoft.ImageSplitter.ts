export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/image-splitter/',
		regex: /<span class="notranslate">Image Splitter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/image-splitter.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/image-splitter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/image-splitter/',
	},
});
