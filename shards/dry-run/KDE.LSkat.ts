export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/lskat/master/windows/',
		regex: /(?<link>[^"'\s<>]*?lskat-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/lskat/master/windows/{captures.link}'],
});
