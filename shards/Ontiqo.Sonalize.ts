export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://sonalize.app/',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.sonalize.app/release/{version}/sonalize-{version}.msixbundle'],
});
