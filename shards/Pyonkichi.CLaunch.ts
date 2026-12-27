export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ss1.xrea.com/pyonkichi.g1.xrea.com/en/claunch.html',
		regex: /archives\/CLaunch_(\d+(?:\.\d+)+)_x64\.zip/i,
	},
	urls: [
		'https://ss1.xrea.com/pyonkichi.g1.xrea.com/archives/CLaunch_{version}_x64.zip',
		'https://ss1.xrea.com/pyonkichi.g1.xrea.com/archives/CLaunch_{version}_x86.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://ss1.xrea.com/pyonkichi.g1.xrea.com/en/claunch_history.html',
	},
});
