export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/podcast-downloader/',
		regex: /<span class="notranslate">Podcast Downloader (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/podcast-downloader.exe',
		'https://files.vovsoft.com/podcast-downloader-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/podcast-downloader/',
	},
});
