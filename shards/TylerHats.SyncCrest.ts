export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TylerHats',
		repo: 'SyncCrest',
	},
	urls: [
		'https://github.com/TylerHats/SyncCrest/releases/download/v{version}/SyncCrest-Setup-{version}.exe',
	],
});
