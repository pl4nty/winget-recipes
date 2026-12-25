export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.flos-freeware.ch/notepad2.html',
		regex: /zip\/Notepad2_(\d+(?:\.\d+)+)_x86\.exe/i,
	},
	urls: [
		'https://www.flos-freeware.ch/zip/Notepad2_{version}_x86.exe',
		'https://www.flos-freeware.ch/zip/Notepad2_{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.flos-freeware.ch/doc/Notepad2.txt',
	},
});
