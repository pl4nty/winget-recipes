export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/kspaceduel/master/windows/',
		regex: /(?<link>[^"'\s<>]*?kspaceduel-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/kspaceduel/master/windows/{captures.link}'],
});
