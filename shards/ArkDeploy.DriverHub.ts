export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ArkDeployDev',
		repo: 'ArkDeploy.DriverHub',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		{
			url: 'https://github.com/ArkDeployDev/ArkDeploy.DriverHub/releases/download/{github.rawTag}/ArkDeploy-DriverHub-Setup-v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
