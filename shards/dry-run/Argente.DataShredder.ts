export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://argenteutilities.com/service/updates.php?hardware=1&arquitectura=X64&hardware=0000000000000000000000000000000000000000000000000000000000000000',
		path: 'data.0.version',
	},
	urls: [
		'https://argenteutilities.com/en/download/datashredderx86',
		'https://argenteutilities.com/en/download/datashredderx64',
		'https://argenteutilities.com/en/download/datashredderarm64',
	],
});
