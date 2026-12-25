export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neil-morrison44',
		repo: 'pocket-sync',
	},
	urls: [
		'https://github.com/neil-morrison44/pocket-sync/releases/download/v{version}/Pocket.Sync_{version}_x64-setup.exe',
	],
});
