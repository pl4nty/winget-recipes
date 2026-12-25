export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'azure-functions-core-tools',
	},
	urls: [
		'https://github.com/Azure/azure-functions-core-tools/releases/download/{version}/func-cli-{version}-x86.msi',
		'https://github.com/Azure/azure-functions-core-tools/releases/download/{version}/func-cli-{version}-x64.msi',
		'https://github.com/Azure/azure-functions-core-tools/releases/download/{version}/Azure.Functions.Cli.win-x86.{version}.zip',
		'https://github.com/Azure/azure-functions-core-tools/releases/download/{version}/Azure.Functions.Cli.win-x64.{version}.zip',
		'https://github.com/Azure/azure-functions-core-tools/releases/download/{version}/Azure.Functions.Cli.win-arm64.{version}.zip',
	],
});
