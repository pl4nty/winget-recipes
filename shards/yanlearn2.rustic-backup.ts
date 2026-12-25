export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yanlearn2',
		repo: 'rustic-backup-rs',
	},
	urls: [
		{
			url: 'https://github.com/yanlearn2/rustic-backup-rs/releases/download/v{version}/RusticBackup-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
