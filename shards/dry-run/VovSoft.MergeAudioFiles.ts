export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/merge-audio-files/',
		regex: /<span class="notranslate">Merge Audio Files (\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/merge-audio-files.exe',
		'https://files.vovsoft.com/merge-audio-files-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/merge-audio-files/',
	},
});
