export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/utilities/konsole/master/windows/?C=N;O=D',
		regex: /(?<link>[^"'\s<>]*?konsole-master-\d+-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/utilities/konsole/master/windows/{captures.link}'],
});
