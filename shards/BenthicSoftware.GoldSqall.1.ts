export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.benthicsoftware.com/downloads.html',
		regex: /apps\/goldsqallsetup(?<version>\d+)_32bit\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: [
		'https://www.benthicsoftware.com/apps/goldsqallsetup{version}_32bit.exe',
		'https://www.benthicsoftware.com/apps/goldsqallsetup{version}_64bit.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.benthicsoftware.com/goldsqall.html',
	},
});
