export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dotnet',
		repo: 'ResXResourceManager',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/dotnet/ResXResourceManager/releases/download/{github.rawTag}/ResXManager.zip',
	],
});
