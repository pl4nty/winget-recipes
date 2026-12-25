export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://worldofworkflows.blob.core.windows.net/releases/WorldOfWorkflowsPE-win_x64-1-6.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://worldofworkflows.blob.core.windows.net/releases/WorldOfWorkflowsPE-win_x64-1-6.exe',
		header: 'etag',
	},
	replace: true,
});
