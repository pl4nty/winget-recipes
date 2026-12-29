export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://downloads.scratch.mit.edu/desktop/Scratch%20Setup.exe'],
		regex: /Scratch(?:%20| )(\d+(?:\.\d+)+)/i,
	},
});
