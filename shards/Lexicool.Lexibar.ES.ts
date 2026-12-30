export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lexicool.com/lexibar_spanish_special_keyboard_characters.asp',
		regex: />\(Version\s*(\d+\.\d+f)/i,
	},
	urls: ['https://downloads.lexicool.com/InstallLexibarES.exe'],
});
