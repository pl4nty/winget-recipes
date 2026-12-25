export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moonlight-stream',
		repo: 'moonlight-qt',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/moonlight-stream/moonlight-qt/releases/download/v{github.version}/MoonlightSetup-{github.version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/moonlight-stream/moonlight-qt/releases/download/v{github.version}/MoonlightSetup-{github.version}.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
