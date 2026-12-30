export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hebrew-translation-hub.com/api/config',
		regex: /v(\d+(?:\.\d+)+)-beta\/TranslationManager-Setup-\d+(?:\.\d+)+\.exe/i,
	},
	urls: [
		'https://mods.hebrew-translation-hub.com/launcher/download/v{version}-beta/TranslationManager-Setup-{version}.exe',
	],
});
