export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://www.sonos.com/redir/controller_software_pc2'],
		regex: /Sonos_(\d+(?:[._-]\d+)*)/i,
		maxRedirects: 2,
	},
});
