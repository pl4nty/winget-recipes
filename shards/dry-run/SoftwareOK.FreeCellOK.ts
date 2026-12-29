export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Microsoft/FreeCellOK/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.softwareok.com/Download/FreeCellOK_Installer.zip'],
});
