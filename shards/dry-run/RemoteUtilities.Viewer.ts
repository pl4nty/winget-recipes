export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.remoteutilities.net/upgrade.ini',
		regex: /viewer-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://update.remoteutilities.net/viewer-{version}.msi'],
});
