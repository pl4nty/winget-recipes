export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unpaved028',
		repo: 'ClipTyper',
	},
	urls: [
		{
			url: 'https://github.com/unpaved028/ClipTyper/releases/download/v{version}/ClipTyper-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
