export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/chessament/master/windows/',
		regex: /(?<link>[^"'\s<>]*?chessament-master-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/chessament/master/windows/{captures.link}'],
});
