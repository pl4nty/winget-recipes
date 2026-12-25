export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vcsjones',
		repo: 'AzureSignTool',
	},
	urls: [
		'https://github.com/vcsjones/AzureSignTool/releases/download/v{version}/AzureSignTool-arm64.exe',
		'https://github.com/vcsjones/AzureSignTool/releases/download/v{version}/AzureSignTool-x64.exe',
	],
});
