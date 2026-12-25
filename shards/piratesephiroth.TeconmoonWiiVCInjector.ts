export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piratesephiroth',
		repo: 'TeconmoonWiiVCInjector',
	},
	urls: [
		{
			url: 'https://github.com/piratesephiroth/TeconmoonWiiVCInjector/releases/download/{github.rawTag}/TeconMoon.s.WiiVC.Injector.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
