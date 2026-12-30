export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vcf-to-xls-converter/',
		regex: /<span class="notranslate">VCF to XLS Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/vcf-to-xls-converter.exe',
		'https://files.vovsoft.com/vcf-to-xls-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vcf-to-xls-converter/',
	},
});
