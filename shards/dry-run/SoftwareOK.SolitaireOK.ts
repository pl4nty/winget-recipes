export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Microsoft/SolitaireOK/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.softwareok.com/Download/SolitaireOK_Installer.zip'],
});
