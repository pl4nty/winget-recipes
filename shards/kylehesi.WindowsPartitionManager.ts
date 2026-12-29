export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kylehesi',
		repo: 'windows-partition-manager',
	},
	urls: [
		'https://github.com/kylehesi/windows-partition-manager/releases/download/v{version}/WindowsPartitionManager-{version}-x64.msi',
	],
});
