export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ColinGPT9',
		repo: 'clips-studio',
	},
	urls: [
		{
			url: 'https://github.com/ColinGPT9/clips-studio/releases/download/{github.rawTag}/ClipsKitty-Web-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
