export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://duplicacy.com/download.html',
		regex: /duplicacy_web_installer_win64_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://acrosync.com/duplicacy-web/duplicacy_web_installer_win64_{version}.exe'],
});
