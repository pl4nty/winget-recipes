export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/proxy-switcher/',
		regex: /<span class="notranslate">Proxy Switcher (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/proxy-switcher.exe',
		'https://files.vovsoft.com/proxy-switcher-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/proxy-switcher/',
	},
});
