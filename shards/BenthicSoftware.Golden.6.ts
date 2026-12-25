export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.benthicsoftware.com/downloads.html',
		regex: /Golden 6\.x[\s\S]*?apps\/goldensetup(?<version>\d+)\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: [
		'https://www.benthicsoftware.com/apps/goldensetup{version}.exe',
		'https://www.benthicsoftware.com/apps/golden64setup{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.benthicsoftware.com/golden.html',
	},
});
