export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/network/kaidan/master/windows/',
		regex: /(?<link>[^"'\s<>]*?kaidan-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/network/kaidan/master/windows/{captures.link}'],
});
