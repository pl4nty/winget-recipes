export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://lockhunter.com/startdownload.htm?imm'],
		regex: /lockhuntersetup_(\d+(?:[._-]\d+)*)/i,
	},
});
