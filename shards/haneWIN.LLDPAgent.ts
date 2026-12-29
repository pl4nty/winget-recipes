export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hanewin.net/lldp-e.htm',
		regex: /https:\/\/r\.hanewin\.net\/lldp(\d+)\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: ['https://r.hanewin.net/lldp{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.hanewin.net/doc/lldp/readme.txt',
	},
});
