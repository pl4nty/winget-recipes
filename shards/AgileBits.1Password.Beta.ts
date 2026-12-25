export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.1password.com/win/1PasswordSetup-latest.BETA.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.1password.com/win/1PasswordSetup-latest.BETA.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://releases.1password.com/windows/beta/',
	},
});
