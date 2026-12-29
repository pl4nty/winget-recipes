export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://chat-web-go.jwzhd.com/v1/common/get-version',
		path: 'data.windowsVersion',
	},
	urls: ['https://app-cdn1.jwznb.com/windows/yunhu-setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.yhchat.com/support/changelog.html',
	},
});
