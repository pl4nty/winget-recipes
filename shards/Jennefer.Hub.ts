export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://releases.jennefer.dev/apps/hub/stable/1.0.0/Jennefer_Hub_1.0.0_x64-setup.exe'],
		regex: /apps\/hub\/stable\/(\d+(?:\.\d+)+)/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://jennefer.dev/changelog',
	},
});
