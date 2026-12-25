export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.scintilla.org/SciTEDownload.html',
		regex: /Release (\d+\.\d+\.\d+)/i,
	},
	urls: [
		'https://www.scintilla.org/Sc32_{version|.|}.exe',
		'https://www.scintilla.org/Sc{version|.|}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.scintilla.org/SciTEHistory.html',
	},
});
