export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mayankgujrathi',
		repo: 'vocoflow',
	},
	urls: [
		{
			url: 'https://github.com/mayankgujrathi/vocoflow/releases/download/v{version}/vocoflow-v{version}-windows-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
