export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/subtitle-renamer/',
		regex: /<span class="notranslate">Subtitle Renamer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/subtitle-renamer.exe',
		'https://files.vovsoft.com/subtitle-renamer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/subtitle-renamer/',
	},
});
