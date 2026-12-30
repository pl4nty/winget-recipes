export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/network-authenticator/',
		regex: /<span class="notranslate">Network Authenticator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: ['https://files.vovsoft.com/network-authenticator.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/network-authenticator/',
	},
});
