export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DeskRipple',
		repo: 'deskripple',
	},
	urls: [
		{
			url: 'https://github.com/DeskRipple/deskripple/releases/download/v{version}/DeskRipple-beta-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
