export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://bingo.flock.co/download.php'],
		regex: /\/fl_win_electron\/Flock-setup-(\d+(?:\.\d+)+)\.exe$/i,
	},
});
