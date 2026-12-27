export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shanselman',
		repo: 'babysmash',
	},
	urls: [
		{
			url: 'https://github.com/shanselman/babysmash/releases/download/v{version}/BabySmash-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
