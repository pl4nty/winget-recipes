export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/office/skrooge/master/windows/',
		regex: /(?<link>[^"'\s<>]*?skrooge-(?<version>master)-\d+-windows-mingw-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/office/skrooge/master/windows/{captures.link}'],
});
