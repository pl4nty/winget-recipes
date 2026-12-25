export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hanewin.net/tftp-e.htm',
		regex: /https:\/\/r\.hanewin\.net\/tftp(\d+)\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: ['https://r.hanewin.net/tftp{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.hanewin.net/doc/tftp/readme.txt',
	},
});
