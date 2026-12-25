export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bozbez',
		repo: 'win-capture-audio',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /-beta$/,
	},
	urls: [
		{
			url: 'https://github.com/bozbez/win-capture-audio/releases/download/{github.rawTag}/win-capture-audio-{github.tag}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
