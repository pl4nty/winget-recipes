export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bined.exbin.org/download/',
		regex: /\?f=bined-(?<version>\d+(?:\.\d+)+)-win32\.exe"/i,
	},
	urls: ['https://bined.exbin.org/download/bined-{version}-win32.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://bined.exbin.org/?p=news',
	},
});
