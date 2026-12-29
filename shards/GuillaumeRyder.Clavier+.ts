export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'guilryder',
		repo: 'clavier-plus',
		tagRegex: /^release/,
	},
	urls: [
		{
			url: 'https://github.com/guilryder/clavier-plus/releases/download/{github.rawTag}/ClavierSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
