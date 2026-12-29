export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://chatterfly.tencent.com/',
		regex: /(?<build>\d+)\/Chatterfly_V(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://chatterfly.gtimg.com/fe/pkg/{captures.build}/Chatterfly_V{version}.exe'],
});
