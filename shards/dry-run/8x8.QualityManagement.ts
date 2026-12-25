export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://qm-screen-recorder.8x8.com/Windows/latest'],
		regex: /\/Windows\/ScreenRecorderSetup-(\d+(?:\.\d+)+)\.msi$/i,
	},
});
