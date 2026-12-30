export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/network-alarmer/',
		regex: /<span class="notranslate">Network Alarmer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/network-alarmer.exe',
		'https://files.vovsoft.com/network-alarmer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/network-alarmer/',
	},
});
