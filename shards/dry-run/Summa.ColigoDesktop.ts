export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop.coligo.com/binaries/cdc/download.php?country=1',
		path: 'current',
	},
	urls: [
		'https://desktop.coligo.com/binaries/cdc/{version}/ColigoSetup.exe',
		'https://desktop.coligo.com/binaries/cdc/{version}/Coligo.msi',
	],
});
