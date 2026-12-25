export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://telechargement.crm.acigo.fr/version.json',
		path: 'version',
	},
	urls: ['https://telechargement.crm.acigo.fr/app-release-{version}.msi'],
});
