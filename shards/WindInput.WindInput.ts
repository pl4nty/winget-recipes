export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://windinput.com/docs',
		regex: /="本文档基于\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dl.windinput.com/WindInput-Setup-{version}.exe',
		'https://dl.windinput.com/WindInput-Setup-{version}-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/huanfeng/WindInput/releases/tag/v{version}',
	},
});
