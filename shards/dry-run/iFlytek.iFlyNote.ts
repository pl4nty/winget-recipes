export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.iflynote.com/voicenote_pc_win'],
		regex: /\/voicenote-(\d+(?:\.\d+)+)\.exe$/i,
	},
});
