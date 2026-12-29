export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://gc-updates.elgato.com/windows/eccw-update/1.0.0/final/update.php',
		path: 'Update.0.Release.0._attributes.Version',
	},
	urls: ['Update.0.Release.0.DownloadUrl64.0'],
});
