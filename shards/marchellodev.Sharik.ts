export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marchellodev',
		repo: 'sharik',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/marchellodev/sharik/releases/download/{github.rawTag}/sharik_v{version}_windows.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
