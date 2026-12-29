export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.regify.com/index.php?PageID=download-regibill',
		regex: /regibill_desktop-(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\.msi/i,
	},
	urls: [
		'https://www.regify.com/DOWNLOAD/regibill-desktop/regibill_desktop-{version}-{captures.build}.msi',
	],
});
