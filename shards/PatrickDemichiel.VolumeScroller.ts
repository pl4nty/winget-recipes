export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'patrickiel',
		repo: 'VolumeScroller',
	},
	urls: [
		{
			url: 'https://github.com/patrickiel/VolumeScroller/releases/download/{github.rawTag}/Volume.Scroller.{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
