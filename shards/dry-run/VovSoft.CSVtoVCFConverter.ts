export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/csv-to-vcf-converter/',
		regex: /<span class="notranslate">CSV to VCF Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/csv-to-vcf-converter.exe',
		'https://files.vovsoft.com/csv-to-vcf-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/csv-to-vcf-converter/',
	},
});
