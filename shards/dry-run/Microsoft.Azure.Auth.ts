export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AzureAD',
		repo: 'microsoft-authentication-cli',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/AzureAD/microsoft-authentication-cli/releases/download/{version}/azureauth-{version}-win-x64.zip',
		'https://github.com/AzureAD/microsoft-authentication-cli/releases/download/{version}/azureauth-{version}-win-arm64.zip',
	],
});
