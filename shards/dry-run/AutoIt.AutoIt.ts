export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.autoitscript.com/autoit3/files/beta/update.dat',
		regex: /\[AutoIt\]\s+version=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.autoitscript.com/autoit3/files/archive/autoit/autoit-v{version}-setup.zip'],
});
