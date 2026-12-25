export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 53018,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/en-us/purview/information-protection-client-relnotes?tabs=windows#version-{version|.|}',
	},
});
