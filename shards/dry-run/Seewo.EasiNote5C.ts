export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://e.seewo.com/',
		regex: /EasiNote5C_(?<version>\d+(?:\.\d+)+)\((?<build>\d+)\)\.exe/i,
	},
	urls: ['https://imlizhi-store-https.seewo.com/EasiNote5C_{version}({captures.build}).exe'],
});
