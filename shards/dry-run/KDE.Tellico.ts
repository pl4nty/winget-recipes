export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/office/tellico/4.3/windows/',
		regex: /(?<link>[^"'\s<>]*?tellico-[\d._-]+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/office/tellico/4.3/windows/{captures.link}'],
});
