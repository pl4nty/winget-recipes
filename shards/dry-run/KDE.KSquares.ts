export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/ksquares/master/windows/?C=N;O=D',
		regex: /(?<link>[^"'\s<>]*?ksquares-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/ksquares/master/windows/{captures.link}'],
});
