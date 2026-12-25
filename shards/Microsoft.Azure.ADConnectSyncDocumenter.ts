export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'AADConnectConfigDocumenter',
	},
	urls: [
		'https://github.com/microsoft/AADConnectConfigDocumenter/releases/download/v{version}/AzureADConnectSyncDocumenter.zip',
	],
});
