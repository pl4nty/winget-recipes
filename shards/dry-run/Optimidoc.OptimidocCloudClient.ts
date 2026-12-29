export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updater.optimidoc.cloud/odclientupdates.txt',
		regex: /client\/OptimiDocCloudClient(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://optimidoc.cloud/client/OptimiDocCloudClient{version}.msi'],
});
