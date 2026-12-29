export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dist.nuget.org/index.json',
		path: 'artifacts.0.versions.0.version',
	},
	urls: ['https://dist.nuget.org/win-x86-commandline/v{version}/nuget.exe'],
});
