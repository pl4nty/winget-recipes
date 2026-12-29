export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fjsoft.at/en/Versions/',
		regex: /oneExplorer\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.fjsoft.at/files/MyPhoneExplorer_Setup_{version}.exe'],
});
