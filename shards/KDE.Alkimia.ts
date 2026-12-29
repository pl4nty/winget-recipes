export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://origin.cdn.kde.org/ci-builds/office/alkimia/master/windows/',
		regex: /(?<link>[^"'\s<>]*?alkimia-master-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://origin.cdn.kde.org/ci-builds/office/alkimia/master/windows/{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
