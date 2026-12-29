export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.softorbits.net/voice-dictation-software/',
		regex: /:\s*\d+;\s*font-size:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}.0/VoiceDictation.exe'],
});
