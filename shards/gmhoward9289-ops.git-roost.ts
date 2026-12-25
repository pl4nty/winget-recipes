export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gmhoward9289-ops',
		repo: 'git-roost',
	},
	urls: [
		{
			url: 'https://github.com/gmhoward9289-ops/git-roost/releases/download/{github.rawTag}/git-roost-{version}-windows.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
