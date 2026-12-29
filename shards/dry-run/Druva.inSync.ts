export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.druva.com/insync/js/data.json',
		path: '0.supportedVersions.0',
	},
	urls: ['0.installerDetails.0.downloadURL'],
});
