export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.clevertouch.com/us/products/clever-software-solutions/clevershare/clevershare2g',
		regex: /Clevershare\+(?<build>[\d._]+)\/Clevershare_Win_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://saharaplc.s3.eu-west-2.amazonaws.com/Clevershare+{captures.build}/Clevershare_Win_{version}.exe',
	],
});
