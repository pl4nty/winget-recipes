export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://app.kinship.io/api/download/addin/assets?version=release',
		path: '0.version',
	},
	urls: [
		'https://app.kinship.io/download/KinshipSetup-{version}.exe',
		'https://app.kinship.io/download/KinshipInstaller-{version}.msi',
	],
});
