export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://ability.com/ab10/msi/AbilitySTD10_EN.msi'],
	state: {
		source: 'response-header',
		url: 'https://ability.com/ab10/msi/AbilitySTD10_EN.msi',
		header: 'etag',
	},
	replace: true,
});
