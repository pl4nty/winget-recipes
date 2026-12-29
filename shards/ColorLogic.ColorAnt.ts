export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://onlinehelp.colorlogic.de/en/whats-new-in-colorant/#111',
		regex: /<h\d+>Bug\s*Fixes\s*in\s*ColorAnt\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://colorlogic.de/Seiten/Download/ColorAnt-{version}-win-x64.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://onlinehelp.colorlogic.de/en/whats-new-in-colorant/#111',
	},
});
