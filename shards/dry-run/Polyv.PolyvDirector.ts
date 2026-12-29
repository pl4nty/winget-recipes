export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://odm.polyv.net/pkg/app/version/all_app_latest_version/',
		path: 'data.lightGuideClient.version',
	},
	urls: ['https://soft.polyv.net/soft/electron/PolyvDirector/PolyvDirector.exe'],
});
