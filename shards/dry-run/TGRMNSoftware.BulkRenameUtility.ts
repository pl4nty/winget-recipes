export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.bulkrenameutility.co.uk/Down/BRU_setup.exe'],
		regex: /BRU_setup_(\d+(?:\.\d+)+)/i,
	},
});
