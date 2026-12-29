export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://stable-downloads.kreya.app/appcast.json',
		path: 'Items.0.Version',
	},
	urls: ['https://stable-downloads.kreya.app/{version}/Kreya-win-x64.msi'],
});
