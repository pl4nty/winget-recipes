export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/download-mailbox-emails/',
		regex: /<span class="notranslate">Download Mailbox Emails (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/download-mailbox-emails.exe',
		'https://files.vovsoft.com/download-mailbox-emails-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/download-mailbox-emails/',
	},
});
