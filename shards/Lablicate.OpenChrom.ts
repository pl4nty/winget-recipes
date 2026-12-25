export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://marketplace.lablicate.com/api/downloads?target=website&page=1&page_size=10&search_key=',
		regex: /"version":"(?<version>\d+(?:\.\d+)+)"[^\[]*?"is_current":true/i,
	},
	urls: [
		'https://products.lablicate.com/openchrom/{version}/OpenChrom_{version}_setup_x64.exe',
		'https://products.lablicate.com/openchrom/{version}/OpenChrom_{version}_setup_ARM64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/openchrom/openchrom/wiki/changelog#{version}',
	},
});
