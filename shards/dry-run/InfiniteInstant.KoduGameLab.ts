export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.kodugamelab.com/downloads/',
		regex: /KoduSetup_(\d+(?:\.\d+)+)\.0\.msi/i,
	},
	urls: ['https://kodugamelab.blob.core.windows.net/blob/Builds/KoduSetup_{version}.0.msi'],
});
