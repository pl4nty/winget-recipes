export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tritium.legal/version',
		regex: /^\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://tritium.legal/static/releases/tritium.{version}.msi'],
});
