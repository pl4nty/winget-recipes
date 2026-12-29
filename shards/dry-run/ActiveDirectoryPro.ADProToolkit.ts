export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://activedirectorypro.com/ad-pro-toolkit/docs/release-notes/',
		regex: /<h\d+\s*id="v\d+-\d+-\d+">v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://store.activedirectorypro.com/downloads/ADProToolkit.msi'],
});
