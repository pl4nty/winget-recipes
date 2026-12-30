export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/image-pixelator/',
		regex: /<span class="notranslate">Image Pixelator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/image-pixelator.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/image-pixelator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/image-pixelator/',
	},
});
