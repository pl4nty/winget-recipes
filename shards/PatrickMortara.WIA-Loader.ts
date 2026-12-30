export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mortara.org/media/wialoader/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.mortara.org/media/wialoader/WIALoader_x64_StandAlone_Setup.exe'],
});
