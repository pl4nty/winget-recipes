export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DIG-',
		repo: 'pw-auto-login',
	},
	urls: [
		{
			url: 'https://github.com/DIG-/pw-auto-login/releases/download/{github.rawTag}/pwal-setup-64b.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
