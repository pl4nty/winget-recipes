export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BrianLima',
		repo: 'UWPHook',
	},
	urls: [
		{
			url: 'https://github.com/BrianLima/UWPHook/releases/download/{github.rawTag}/UWPHook.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
