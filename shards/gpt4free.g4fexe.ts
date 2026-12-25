export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gpt4free',
		repo: 'g4f.exe',
	},
	urls: [
		{
			url: 'https://github.com/gpt4free/g4f.exe/releases/download/{github.rawTag}/g4f_launcher.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
