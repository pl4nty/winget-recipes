export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 102778,
		regex: /^(?:MixedRealityFeatureTool\.exe)$/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/en-us/windows/mixed-reality/develop/unity/welcome-to-mr-feature-tool#changes-in-this-release',
	},
});
