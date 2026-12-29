export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/knetwalk/master/windows/',
		regex: /(?<link>[^"'\s<>]*?knetwalk-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/knetwalk/master/windows/{captures.link}'],
});
