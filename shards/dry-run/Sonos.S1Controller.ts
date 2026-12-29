export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://www.sonos.com/en/redir/controller_software_pc'],
		regex: /Sonos_(\d+(?:[._-]\d+)*)/i,
	},
});
