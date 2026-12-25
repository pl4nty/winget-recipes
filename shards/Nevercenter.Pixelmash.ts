export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nevercenter.com/pixelmash/download/',
		regex: /Pixelmash (\d+(?:\.\d+)+) \(Win x64\)/i,
	},
	urls: [
		'https://nevercenter.com/pixelmash/download/filearchive/Install_Pixelmash_{version|.|_}_win.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://nevercenter.com/pixelmash/release_notes/',
	},
});
