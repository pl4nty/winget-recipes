export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/pim/kontact/master/windows/',
		regex: /(?<link>[^"'\s<>]*?kontact-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/pim/kontact/master/windows/{captures.link}'],
});
