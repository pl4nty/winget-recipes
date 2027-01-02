export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.notetab.com/',
		regex: /\s*Light\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.notetab.com/ftp/NoteTab_Light_Setup.exe'],
	replace: true,
});
