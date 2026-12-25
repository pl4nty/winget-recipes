export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BrocatScript',
		repo: 'PowerSetSetup',
	},
	urls: [
		{
			url: 'https://github.com/BrocatScript/PowerSetSetup/releases/download/{github.rawTag}/PowerSetSetup_Installer-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
