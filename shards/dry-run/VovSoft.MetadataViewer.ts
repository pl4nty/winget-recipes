export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/metadata-viewer/',
		regex: /<span class="notranslate">Metadata Viewer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/metadata-viewer.exe',
		'https://files.vovsoft.com/metadata-viewer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/metadata-viewer/',
	},
});
