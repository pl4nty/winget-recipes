export default defineShard({
	strategy: 'ms-download-center',
	version: {
		source: 'display',
	},
	msDownloadCenter: {
		id: 27225,
		regex: /^(?:SpeechPlatformRuntime\.msi)$/i,
	},
});
