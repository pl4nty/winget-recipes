export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://apps.kde.org/crowtranslate/index.xml',
		regex:
			/(?<link>https?:[^"'\s<>]*?crow-translate-(?<version>\d+(?:\.\d+)+)-windows-cl-msvc\d+-x86_64\.exe)/i,
	},
	urls: ['{captures.link}'],
});
