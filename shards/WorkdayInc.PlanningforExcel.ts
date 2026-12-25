export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://clickonce.adaptiveinsights.com/planning/latest/WorkdayAdaptivePlanningExcelSetup.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://clickonce.adaptiveinsights.com/planning/latest/WorkdayAdaptivePlanningExcelSetup.exe',
		header: 'etag',
	},
	replace: true,
});
