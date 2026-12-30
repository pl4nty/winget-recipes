export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vcf-splitter/',
		regex: /<span class="notranslate">VCF Splitter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/vcf-splitter.exe',
		'https://files.vovsoft.com/vcf-splitter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vcf-splitter/',
	},
});
