export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OlapPivotTableExtensions',
		repo: 'OlapPivotTableExtensions',
	},
	urls: [
		{
			url: 'https://github.com/OlapPivotTableExtensions/OlapPivotTableExtensions/releases/download/v{version}/OLAP.PivotTable.Extensions.Setup.v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
