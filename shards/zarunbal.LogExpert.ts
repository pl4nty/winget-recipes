export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LogExperts',
		repo: 'LogExpert',
	},
	urls: [
		{
			url: 'https://github.com/LogExperts/LogExpert/releases/download/v{version}/LogExpert.{version}.zip',
			nestedInstallerMatches: ['LogExpert.exe'],
		},
		'https://github.com/LogExperts/LogExpert/releases/download/v{version}/LogExpert-Setup-{version}.exe',
	],
});
