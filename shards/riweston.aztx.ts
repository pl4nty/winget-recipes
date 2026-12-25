export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'riweston',
		repo: 'aztx',
	},
	urls: [
		{
			url: 'https://github.com/riweston/aztx/releases/download/{github.rawTag}/aztx_{version}_windows_arm64.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://github.com/riweston/aztx/releases/download/{github.rawTag}/aztx_{version}_windows_386.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/riweston/aztx/releases/download/{github.rawTag}/aztx_{version}_windows_amd64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
