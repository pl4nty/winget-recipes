export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.testfully.io/desktop/updater-prod.json',
		path: 'version',
	},
	urls: ['https://releases.testfully.io/desktop/build-562/Testfully_{version}_x64_en-US.msi'],
});
