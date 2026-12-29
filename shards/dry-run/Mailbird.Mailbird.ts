export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://download.getmailbird.com/installers/versions/updates_v3.txt',
		regex: /(\d+(?:_\d+)+)\/MailbirdSetup\.exe/i,
	},
	urls: ['https://download.getmailbird.com/installers/versions/{version}/MailbirdSetup.exe'],
});
