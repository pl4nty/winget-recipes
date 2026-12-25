export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Der-Floh',
		repo: 'Video-To-Ascii',
	},
	urls: [
		{
			url: 'https://github.com/Der-Floh/Video-To-Ascii/releases/download/v{version}/VideoToAscii-v{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
