export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gchudov',
		repo: 'cuetools.net',
	},
	urls: [
		{
			url: 'https://github.com/gchudov/cuetools.net/releases/download/{github.rawTag}/CUETools_{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/gchudov/cuetools.net/releases/download/{github.rawTag}/CUETools_{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/gchudov/cuetools.net/releases/download/{github.rawTag}/CUETools_{version}.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
