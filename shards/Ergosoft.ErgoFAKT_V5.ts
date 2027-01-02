export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://updates.ergofakt.de/downloads/ergofakt_v5/stable/ergofakt5.msi'],
	state: {
		source: 'response-header',
		url: 'https://updates.ergofakt.de/downloads/ergofakt_v5/stable/ergofakt5.msi',
		header: 'etag',
	},
	replace: true,
});
