export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://zentimo.com/startdownload.htm?imm'],
		regex: /zentimosetuppro_(\d+(?:[._-]\d+)*)/i,
	},
});
