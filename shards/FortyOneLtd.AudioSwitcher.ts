export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xenolightning',
		repo: 'AudioSwitcher_v1',
	},
	urls: [
		{
			url: 'https://github.com/xenolightning/AudioSwitcher_v1/releases/download/{github.rawTag}/AudioSwitcher.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
