export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.passmark.com/products/wirelessmonitor/history.php',
		regex: /[Vv](?<major>\d+\.\d+)(?:\.|[\s\S]{0,60}?[Bb]uild\s*)(?<build>\d+)/i,
	},
	version: '{captures.major}.{captures.build}',
	urls: ['https://www.passmark.com/downloads/wirelessmon.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.passmark.com/downloads/wirelessmon.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.passmark.com/products/wirelessmonitor/',
	},
	replace: true,
});
