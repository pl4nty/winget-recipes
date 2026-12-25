export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zaidbharde',
		repo: 'devsetup',
	},
	urls: [
		{
			url: 'https://github.com/zaidbharde/devsetup/releases/download/v{version}/devsetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
