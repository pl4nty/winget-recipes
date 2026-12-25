export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyanfish',
		repo: 'naps2',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		{
			url: 'https://github.com/cyanfish/naps2/releases/download/{github.rawTag}/naps2-{version}-win-x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/cyanfish/naps2/releases/download/{github.rawTag}/naps2-{version}-win-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/cyanfish/naps2/releases/download/{github.rawTag}/naps2-{version}-win-x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
