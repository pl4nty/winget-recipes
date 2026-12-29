export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}.0.0',
	pageMatch: {
		url: 'https://mesimedical.com/abpimd-mesi-results',
		regex:
			/(?<build>\d+)\/(?<part2>\d+)-mesiresults-installer-(?<version>\d+(?:_\d+)+)_(?<part3>[\d._]+)\.exe/i,
	},
	urls: [
		'https://www.datocms-assets.com/{captures.build}/{captures.part2}-mesiresults-installer-{version}_{captures.part3}.exe',
	],
});
