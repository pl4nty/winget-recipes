export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tonyp7',
		repo: 'ImageView',
	},
	urls: [
		{
			url: 'https://github.com/tonyp7/ImageView/releases/download/{github.rawTag}/ImageView_{version}_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
