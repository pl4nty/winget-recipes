export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://abaclient-prod.app.abasky.net/release/currentVersion.json',
		path: 'version',
	},
	urls: ['msi_en', 'msi_de', 'msi_it', 'msi_fr'],
});
