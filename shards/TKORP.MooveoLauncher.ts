export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://mooveo-cdn-dev.s3.fr-par.scw.cloud/launcher/latest.json',
		path: 'version',
	},
	urls: [
		{
			url: 'https://mooveo-cdn-dev.s3.fr-par.scw.cloud/launcher/v{version}/Mooveo_{version}_x64-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
