export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/kiriki/master/windows/',
		regex: /(?<link>[^"'\s<>]*?kiriki-master-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/kiriki/master/windows/{captures.link}'],
});
