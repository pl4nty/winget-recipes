export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://api.nuget.org/v3-flatcontainer/dotnet-ef/index.json',
		regex: /"(\d+\.\d+\.\d+)"/i,
	},
	urls: ['https://globalcdn.nuget.org/packages/dotnet-ef.{version}.nupkg'],
});
