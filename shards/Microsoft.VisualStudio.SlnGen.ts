export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://api.nuget.org/v3-flatcontainer/microsoft.visualstudio.slngen.tool/index.json',
		regex: /"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://globalcdn.nuget.org/packages/microsoft.visualstudio.slngen.tool.{version}.nupkg',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://globalcdn.nuget.org/packages/microsoft.visualstudio.slngen.tool.{version}.nupkg',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
