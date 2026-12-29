export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://builds.dotnet.microsoft.com/dotnet/release-metadata/6.0/releases.json',
		path: 'latest-runtime',
	},
	urls: [
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/aspnetcore/Runtime/{version}/dotnet-hosting-{version}-win.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
