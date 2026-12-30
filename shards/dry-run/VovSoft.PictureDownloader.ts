export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/picture-downloader/',
		regex: /<span class="notranslate">Picture Downloader (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/picture-downloader.exe',
		'https://files.vovsoft.com/picture-downloader-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/picture-downloader/',
	},
});
