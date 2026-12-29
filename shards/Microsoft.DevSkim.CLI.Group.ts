function cli(name: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'microsoft',
			repo: 'DevSkim',
			method: 'api-sort',
			assetRegex: new RegExp(String.raw`^(?:DevSkim_CLI_${name}_\d+\.\d+\.\d+\.zip)$`, 'i'),
		},
	});
}

export default {
	'Microsoft.DevSkim.CLI.DotNetTool': cli('netcoreapp'),
	'Microsoft.DevSkim.CLI.LibraryPackage': cli('win'),
};
