export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/picmi/master/windows/',
		regex: /(?<link>[^"'\s<>]*?picmi-(?<version>master)-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/games/picmi/master/windows/{captures.link}'],
});
