export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/ip-to-country-converter/',
		regex: /<span class="notranslate">IP to Country Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/ip-to-country-converter.exe',
		'https://files.vovsoft.com/ip-to-country-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/ip-to-country-converter/',
	},
});
