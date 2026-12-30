export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/batch-url-downloader/',
		regex: /<span class="notranslate">Batch URL Downloader (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/batch-url-downloader.exe',
		'https://files.vovsoft.com/batch-url-downloader-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/batch-url-downloader/',
	},
});
