export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://reelary.app/download',
		regex: /Reelary_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://models.reelary.app/downloads/Reelary_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://reelary.app/download',
	},
});
