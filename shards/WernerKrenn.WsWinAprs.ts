export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.pc-wetterstation.de/wswinaprs.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.pc-wetterstation.de/wswinaprs.exe',
		header: 'last-modified',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.pc-wetterstation.de/info_en.txt',
	},
});
