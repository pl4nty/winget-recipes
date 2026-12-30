export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/random-wordlist-generator/',
		regex: /<span class="notranslate">Random Wordlist Generator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/random-wordlist-generator.exe',
		'https://files.vovsoft.com/random-wordlist-generator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/random-wordlist-generator/',
	},
});
