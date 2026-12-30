export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vov-music-player/',
		regex: /<span class="notranslate">Vov Music Player (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/vov-music-player.exe',
		'https://files.vovsoft.com/vov-music-player-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vov-music-player/',
	},
});
