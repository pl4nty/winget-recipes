export default defineShard({
	strategy: 'json',
	version: '{version}.0',
	json: {
		url: 'https://odm.polyv.net/pkg/app/version/all_app_latest_version/',
		path: 'data.liveClient.version',
	},
	urls: ['https://soft.polyv.net/rc/PolyvLiveSetup64.exe'],
});
