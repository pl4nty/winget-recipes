export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unlimitedbacon',
		repo: 'stl-thumb',
	},
	urls: [
		{
			url: 'https://github.com/unlimitedbacon/stl-thumb/releases/download/{github.rawTag}/STL-Thumb-Windows_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
