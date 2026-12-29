export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updates-api.picotech.com/api/v3/Releases/Picoscope/Auto?Os=Windows&Architecture=AMD64&EnableBetaVersions=False&GetLatestVersion=True',
		path: '0.version',
	},
	urls: ['https://www.picoauto.com/download/software/sr/PicoScope_7_Automotive_{version}.x64.exe'],
});
