export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updates-api.picotech.com/api/v3/Releases/PicoLog/PicoLog?Os=Windows&Architecture=AMD64&EnableBetaVersions=False&GetLatestVersion=True',
		path: '0.version',
	},
	urls: ['https://www.picotech.com/download/software/picolog6/sr/picolog-setup-{version}.exe'],
});
