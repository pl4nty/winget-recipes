export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://builds.dotnet.microsoft.com/dotnet/release-metadata/3.1/releases.json',
		path: 'latest-runtime',
	},
	urls: [
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Runtime/{version}/dotnet-runtime-{version}-win-arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Runtime/{version}/dotnet-runtime-{version}-win-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Runtime/{version}/dotnet-runtime-{version}-win-x86.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Runtime/{version}/dotnet-runtime-{version}-win-arm.zip',
			overrides: {
				Architecture: 'arm',
			},
		},
	],
});
