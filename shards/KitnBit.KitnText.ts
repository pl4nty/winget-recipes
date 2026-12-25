export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.kitnbit.site/downloads/KitnText_Setup.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.kitnbit.site/downloads/KitnText_Setup.msi',
		header: 'etag',
	},
	replace: true,
});
