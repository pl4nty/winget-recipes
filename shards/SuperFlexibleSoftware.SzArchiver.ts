export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.syncovery.com/szarchiver/',
		regex: /\/release\/SzArchiver64Setup(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.syncovery.com/release/SzArchiver64Setup{version}.exe'],
});
