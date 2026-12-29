export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tricerat.com/client-downloads',
		regex: /hubfs\/ScrewDriversClient_(\d+(?:\.\d+)+)_x64\.msi/i,
	},
	urls: ['https://www.tricerat.com/hubfs/ScrewDriversClient_{version}_x64.msi'],
});
