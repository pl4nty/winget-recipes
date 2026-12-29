export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://e.seewo.com/',
		regex: /SmartpenServiceSetup_(?<version>\d+(?:\.\d+)+)\((?<build>\d+)\)\.exe/i,
	},
	urls: [
		'https://imlizhi-store-https.seewo.com/SmartpenServiceSetup_{version}({captures.build}).exe',
	],
});
