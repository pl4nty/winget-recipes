export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ijesudhode',
		repo: 'ije',
	},
	urls: [
		{
			url: 'https://github.com/ijesudhode/ije/releases/download/{github.rawTag}/IJe_installer_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
