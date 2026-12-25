export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StuderWorks',
		repo: 'AzureDevOpsProjectRepoDownloader',
	},
	urls: [
		'https://github.com/StuderWorks/AzureDevOpsProjectRepoDownloader/releases/download/{github.rawTag}/DevOps.BulkRepoDownloader.zip',
	],
});
