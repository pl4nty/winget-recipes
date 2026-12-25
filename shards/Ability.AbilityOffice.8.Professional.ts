export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://ability.com/ab8/msi/AbilityPRO8_EN.msi'],
	state: {
		source: 'response-header',
		url: 'https://ability.com/ab8/msi/AbilityPRO8_EN.msi',
		header: 'etag',
	},
});
