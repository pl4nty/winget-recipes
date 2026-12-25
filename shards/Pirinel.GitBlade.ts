export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gitblade.com/',
		regex: /\/dl\/gitblade-(?<version>\d+(?:\.\d+)+)-win32-x64\.exe/i,
	},
	version: {
		source: 'display',
	},
	urls: ['https://gitblade.com/dl/gitblade-{version}-win32-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://gitblade.com/releases',
	},
});
