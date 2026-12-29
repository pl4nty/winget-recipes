export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.luxafor.com/versioning/api/luxafor_blz159is6sp00pugtpqi0fvq/latest',
		path: 'version',
	},
	urls: [
		{
			url: 'https://api.luxafor.com/versioning/download/luxafor_blz159is6sp00pugtpqi0fvq/{version}/LuxaforApp-Installer-{version}-nonet.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
