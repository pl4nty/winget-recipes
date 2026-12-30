export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://navaro.link/',
		regex: /navarolink-Host-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://dl.navarodesk.com/navarolink/host/{version}'],
});
