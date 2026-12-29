export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/killbots/master/windows/',
		regex: /(?<link>[^"'\s<>]*?killbots-master-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/killbots/master/windows/{captures.link}'],
});
