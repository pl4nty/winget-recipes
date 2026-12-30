export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/file-checksum-calculator/',
		regex: /<span class="notranslate">File Checksum Calculator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/file-checksum-calculator.exe',
		'https://files.vovsoft.com/file-checksum-calculator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/file-checksum-calculator/',
	},
});
