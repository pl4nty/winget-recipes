export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://files.vovsoft.com/bulk-domain-appraisal.exe',
		'https://files.vovsoft.com/bulk-domain-appraisal-portable.zip',
	],
	replace: true,
});
