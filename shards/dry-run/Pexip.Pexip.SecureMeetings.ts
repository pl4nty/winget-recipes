export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pexip.com/help-center/app-download/current-releases',
		regex: /Pexip_(\d+(?:\.\d+)+)\.msix/i,
	},
	urls: ['https://www.pexip.com/hubfs/Pexip_{version}.msix'],
});
