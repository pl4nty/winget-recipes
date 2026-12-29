export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/ksnakeduel/master/windows/?C=N;O=D',
		regex: /(?<link>[^"'\s<>]*?ksnakeduel-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/ksnakeduel/master/windows/{captures.link}'],
});
