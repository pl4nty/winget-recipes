export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://macabacus.com/downloads',
		regex: /Macabacus-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://downloads.macabacus.com/software/Macabacus-{version}.msi'],
});
