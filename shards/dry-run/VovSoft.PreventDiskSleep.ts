export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/prevent-disk-sleep/',
		regex: /<span class="notranslate">Prevent Disk Sleep (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/prevent-disk-sleep.exe',
		'https://files.vovsoft.com/prevent-disk-sleep-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/prevent-disk-sleep/',
	},
});
