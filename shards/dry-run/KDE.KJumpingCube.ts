export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/kjumpingcube/master/windows/',
		regex:
			/(?<link>[^"'\s<>]*?kjumpingcube-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/kjumpingcube/master/windows/{captures.link}'],
});
