export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maharmstone',
		repo: 'btrfs',
	},
	urls: [
		{
			url: 'https://github.com/maharmstone/btrfs/releases/download/{github.rawTag}/btrfs-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/maharmstone/btrfs/releases/download/{github.rawTag}/btrfs-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/maharmstone/btrfs/releases/download/{github.rawTag}/btrfs-{version}.zip',
			overrides: {
				Architecture: 'arm',
			},
		},
		{
			url: 'https://github.com/maharmstone/btrfs/releases/download/{github.rawTag}/btrfs-{version}.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
