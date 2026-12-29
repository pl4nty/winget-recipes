export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://fileviewerplus.com/dl'],
		regex: /\/fvp_setup_(\d+\.\d+\.\d+)\.\d+[a-z]*\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://fileviewerplus.com/version_history#:~:text=Version-,{version}',
	},
});
