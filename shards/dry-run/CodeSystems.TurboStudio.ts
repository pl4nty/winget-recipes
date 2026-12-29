export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://turbo.net/download',
		regex: /turbo-studio-(\d+(?:[._]\d+)+)\.msi/i,
	},
	urls: ['https://download.turbo.net/studio/{version}/turbo-studio-{version}.msi'],
});
