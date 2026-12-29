export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://getcoldturkey.com/news/',
		regex: /\s*Blocker\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://getcoldturkey.com/files/Cold_Turkey_Installer.exe'],
});
