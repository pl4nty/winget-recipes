export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/contact-manager/',
		regex: /<span class="notranslate">Contact Manager (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/contact-manager.exe',
		'https://files.vovsoft.com/contact-manager-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/contact-manager/',
	},
});
