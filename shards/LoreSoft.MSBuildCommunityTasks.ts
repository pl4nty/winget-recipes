export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loresoft',
		repo: 'msbuildtasks',
	},
	urls: [
		{
			url: 'https://github.com/loresoft/msbuildtasks/releases/download/{github.rawTag}/MSBuild.Community.Tasks.v{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
