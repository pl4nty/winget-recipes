export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://update.rode.com/rode-devices-manifest.json',
		path: 'wmicro-manifest.master-version.update-version',
	},
	urls: ['https://update.rode.com/central/RODE_Central_WIN.zip'],
});
