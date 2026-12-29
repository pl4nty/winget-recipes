export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.izarc.org/downloads/',
		regex: /downloads\/IZArc_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.izarc.org/downloads/IZArc_{version}.exe'],
});
