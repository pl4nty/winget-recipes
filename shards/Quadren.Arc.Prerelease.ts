export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quadren',
		repo: 'arc',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		{
			url: 'https://github.com/quadren/arc/releases/download/{github.rawTag}/Arc_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
