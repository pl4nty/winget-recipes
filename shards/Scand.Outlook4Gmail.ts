export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://outlook4gmail.scand.com/downloads/Outlook4GmailSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://outlook4gmail.scand.com/downloads/Outlook4GmailSetup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://outlook4gmail.scand.com/changelog/',
	},
	replace: true,
});
