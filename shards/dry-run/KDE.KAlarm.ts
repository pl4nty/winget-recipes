export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/pim/kalarm/master/windows/?C=N;O=D',
		regex: /(?<link>[^"'\s<>]*?kalarm-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/pim/kalarm/master/windows/{captures.link}'],
});
