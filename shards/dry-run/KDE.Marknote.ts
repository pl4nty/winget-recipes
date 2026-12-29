export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/office/marknote/master/windows/?C=N;O=D',
		regex: /(?<link>[^"'\s<>]*?marknote-master-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/office/marknote/master/windows/{captures.link}'],
});
