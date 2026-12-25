export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://cdn.efficient-elements.com/msi/ee4p_pu.msi',
		'https://cdn.efficient-elements.com/msi/ee4p_pm.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://cdn.efficient-elements.com/msi/ee4p_pu.msi',
		header: 'etag',
	},
});
