export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DimonSmart',
		repo: 'NugetMcpServer',
	},
	urls: [
		'https://github.com/DimonSmart/NugetMcpServer/releases/download/v{version}/NugetMcpServer-win-x64-{version}.zip',
	],
});
