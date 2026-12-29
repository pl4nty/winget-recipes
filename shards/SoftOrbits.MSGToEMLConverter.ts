export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/msg-to-eml-converter/',
		regex: /:\s*\d+;\s*font-size:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/MsgToEml.exe'],
});
