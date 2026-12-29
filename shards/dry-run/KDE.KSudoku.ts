export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/ksudoku/master/windows/?C=N;O=D',
		regex: /(?<link>[^"'\s<>]*?ksudoku-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/ksudoku/master/windows/{captures.link}'],
});
