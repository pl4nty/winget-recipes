export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/batch-image-resizer/',
		regex: /<span class="notranslate">Batch Image Resizer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/batch-image-resizer.exe',
		'https://files.vovsoft.com/batch-image-resizer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/batch-image-resizer/',
	},
});
