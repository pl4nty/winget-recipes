export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.teamviewer.com/en/download/windows/',
		regex: /TeamViewerQuickSupport[\s\S]{1,600}?versionNumber\W+value\W+(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.teamviewer.com/download/TeamViewerQS.exe',
		'https://download.teamviewer.com/download/TeamViewerQS_x64.exe',
	],
});
