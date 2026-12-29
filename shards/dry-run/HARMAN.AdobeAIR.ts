export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://airsdk.wxlift.com/api/versions/release-notes',
		path: '0.versionName',
	},
	urls: ['https://airsdk.wxlift.com/assets/downloads/{version}/AdobeAIR.exe'],
});
