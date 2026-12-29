export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://leafviewer.app/',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.leafviewer.app/{version}/leafviewer-{version}.msixbundle'],
});
