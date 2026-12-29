export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/klines/master/windows/',
		regex: /(?<link>[^"'\s<>]*?klines-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/klines/master/windows/{captures.link}'],
});
