export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bailey27',
		repo: 'cppcryptfs',
	},
	urls: [
		'https://github.com/bailey27/cppcryptfs/releases/download/{github.rawTag}/cppcryptfs_32.exe',
		'https://github.com/bailey27/cppcryptfs/releases/download/{github.rawTag}/cppcryptfs.exe',
		'https://github.com/bailey27/cppcryptfs/releases/download/{github.rawTag}/cppcryptfs_arm64.exe',
	],
});
