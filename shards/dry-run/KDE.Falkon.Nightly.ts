export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/network/falkon/master/windows/',
		regex: /(?<link>[^"'\s<>]*?falkon-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/network/falkon/master/windows/{captures.link}'],
});
