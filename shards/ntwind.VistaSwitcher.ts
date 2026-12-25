export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/freeware/vistaswitcher.html',
		regex: /VistaSwitcher_(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/VistaSwitcher_{version}-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/freeware/vistaswitcher.html',
	},
});
