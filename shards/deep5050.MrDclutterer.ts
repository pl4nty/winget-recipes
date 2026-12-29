export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dpnkrpl',
		repo: 'Mr.Dclutterer',
	},
	urls: [
		{
			url: 'https://github.com/dpnkrpl/Mr.Dclutterer/releases/download/{github.rawTag}/Mr.Dclutterer.Setup.{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
