export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DataDog',
		repo: 'dd-trace-dotnet',
	},
	urls: [
		'https://github.com/DataDog/dd-trace-dotnet/releases/download/v{version}/datadog-dotnet-apm-{version}-x64.msi',
	],
});
