export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://navaro.link/',
		regex: /navarolink-Komplett-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://dl.navarodesk.com/navarolink/komplett/{version}'],
});
