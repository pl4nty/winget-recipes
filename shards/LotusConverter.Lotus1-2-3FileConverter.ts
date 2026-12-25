export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://lotusconverter.com',
		regex: /https:\/\/lotusconverter\.com\/download\/LotusConverter\-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://lotusconverter.com/download/LotusConverter-{version}.msi'],
});
