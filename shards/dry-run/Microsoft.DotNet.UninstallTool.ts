export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dotnet',
		repo: 'cli-lab',
	},
	urls: ['https://github.com/dotnet/cli-lab/releases/download/{version}/dotnet-core-uninstall.msi'],
});
