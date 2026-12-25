export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'th0rgal',
		repo: 'shard',
	},
	urls: [
		'https://github.com/th0rgal/shard/releases/download/v{version}/shard-launcher-windows-x64.msi',
	],
});
