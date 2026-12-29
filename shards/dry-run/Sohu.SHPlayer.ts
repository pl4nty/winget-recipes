export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://p2p.hd.sohu.com/dcs.do?f=1&s=1080'],
		regex: /SoHuVA_(\d+(?:\.\d+){3})/i,
	},
});
