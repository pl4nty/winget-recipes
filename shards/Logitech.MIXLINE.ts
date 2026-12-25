export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updates-mixline.logitech.io/appgate/beta/channels/prod/updater.json',
		path: 'version',
	},
	urls: ['https://updates-mixline.logitech.io{data.msi}'],
});
