export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/kshisen/master/windows/',
		regex: /(?<link>[^"'\s<>]*?kshisen-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/kshisen/master/windows/{captures.link}'],
});
