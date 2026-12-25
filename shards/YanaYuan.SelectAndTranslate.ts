export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://selectandtranslate.z7.web.core.windows.net/',
		regex:
			/https:\/\/selectandtranslate\.blob\.core\.windows\.net\/downloads\/SelectAndTranslate_Setup_v(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://selectandtranslate.blob.core.windows.net/downloads/SelectAndTranslate_Setup_v{version}.exe',
	],
});
