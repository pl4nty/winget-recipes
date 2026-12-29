export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.regify.com/index.php?PageID=download-regipay',
		regex: /regipay_desktop-(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\.msi/i,
	},
	urls: [
		'https://www.regify.com/DOWNLOAD/regipay-desktop/regipay_desktop-{version}-{captures.build}.msi',
	],
});
