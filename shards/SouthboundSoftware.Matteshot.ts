export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'btsouth',
		repo: 'matteshot',
	},
	urls: [
		{
			url: 'https://download.matteshot.app/MatteshotSetup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
