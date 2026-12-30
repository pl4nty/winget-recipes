export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.genie9.com/gbm-ai/releases',
		regex: /releases\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.genie9.com/api/gbm-ai/download/{version}/main/windows_amd64',
		'https://www.genie9.com/api/gbm-ai/download/{version}/main/windows_arm64',
	],
	releaseNotes: { releaseNotesUrl: 'https://www.genie9.com/gbm-ai/releases/{version}' },
});
