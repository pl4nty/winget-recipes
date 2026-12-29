export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://builds.dotnet.microsoft.com/dotnet/release-metadata/5.0/releases.json',
		path: 'latest-sdk',
	},
	urls: [
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Sdk/{version}/dotnet-sdk-{version}-win-arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Sdk/{version}/dotnet-sdk-{version}-win-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Sdk/{version}/dotnet-sdk-{version}-win-x86.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
