export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://e.seewo.com/',
		regex: /EasirecorderSetup_(?<version>\d+(?:\.\d+)+)\((?<build>\d+)\)\.exe/i,
	},
	urls: ['https://imlizhi-store-https.seewo.com/EasirecorderSetup_{version}({captures.build}).exe'],
});
