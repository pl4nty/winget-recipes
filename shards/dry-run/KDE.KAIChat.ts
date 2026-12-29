export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/utilities/kaichat/0.7/windows/',
		regex: /(?<link>[^"'\s<>]*?kaichat-[\d._-]+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/utilities/kaichat/0.7/windows/{captures.link}'],
});
