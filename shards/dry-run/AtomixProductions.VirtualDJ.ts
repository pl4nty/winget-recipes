export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'display',
	},
	redirectMatch: {
		url: ['https://virtualdj.com/download/pc'],
		regex: /install_virtualdj_(\d+(?:[._-]\d+)*)/i,
	},
});
