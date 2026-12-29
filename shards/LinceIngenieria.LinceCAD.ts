export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lincecad.com/en/whats-new.html#registro',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.lincecad.com/descargas/v{version}/LinceCAD-{version}-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.lincecad.com/en/whats-new.html#registro',
	},
});
