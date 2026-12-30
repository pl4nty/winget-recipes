export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://hybridadmanager.tidereach.uk/api/release',
		path: 'version',
	},
	urls: ['https://hybridadmanager.tidereach.uk/downloads/HybridAdManager-{version}.msi'],
});
