export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://e.seewo.com/download/file?code=SeewoBrowser'],
		regex: /SeewoBrowser_x86_(\d+(?:\.\d+)+)\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://e.seewo.com/',
	},
});
