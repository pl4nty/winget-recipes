export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.genie9.com/gbm-ai/releases/10.2.2',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.genie9.com/api/gbm-ai/download/{version}/main/windows_amd64',
		'https://www.genie9.com/api/gbm-ai/download/{version}/main/windows_arm64',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.genie9.com/gbm-ai/releases/{version}',
	},
});
