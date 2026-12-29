export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://logtagrecorders.com/downloads/',
		regex: /ltanalyzer_(\d+)r8\.msi/i,
	},
	urls: [
		'https://logtagrecorders.com/app/uploads/ltanalyzer_{version}r8.msi',
		'https://logtagrecorders.com/app/uploads/ltanalyzer_{version}r8.exe',
	],
});
