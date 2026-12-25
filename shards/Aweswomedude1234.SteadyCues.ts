export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aweswomedude1234',
		repo: 'motion-cues',
	},
	urls: [
		{
			url: 'https://github.com/Aweswomedude1234/motion-cues/releases/download/{github.rawTag}/SteadyCues.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
