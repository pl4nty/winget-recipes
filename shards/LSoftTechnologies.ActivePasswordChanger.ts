export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.password-changer.com/',
		regex: /Release Note: <span class="red">Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.lsoft.net/PasswordChanger-Demo-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.password-changer.com/updates.htm',
	},
});
