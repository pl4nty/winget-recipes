export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/auto-change-wallpapers/',
		regex: /<span class="notranslate">Auto Change Wallpapers (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/auto-change-wallpapers.exe',
		'https://files.vovsoft.com/auto-change-wallpapers-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/auto-change-wallpapers/',
	},
});
